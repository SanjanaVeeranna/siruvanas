"""Auth endpoints. Tokens live in httpOnly cookies, so JavaScript on the page can never read them."""
import jwt
from fastapi import APIRouter, Cookie, Depends, Header, HTTPException, Request, Response
from pydantic import BaseModel, ConfigDict, EmailStr, Field

from . import config, supabase_auth as sb
from .security import rate_limit

router = APIRouter(prefix="/api/auth", tags=["auth"])

ACCESS_COOKIE = "sb_access"
REFRESH_COOKIE = "sb_refresh"
REFRESH_MAX_AGE = 60 * 60 * 24 * 30


# ---------- schemas ----------
class _In(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)


class SignupIn(_In):
    name: str = Field(min_length=1, max_length=80)
    email: EmailStr
    password: str = Field(min_length=8, max_length=72)


class LoginIn(_In):
    email: EmailStr
    password: str = Field(min_length=1, max_length=72)


class ForgotIn(_In):
    email: EmailStr


class ResetIn(BaseModel):
    access_token: str = Field(min_length=20)
    password: str = Field(min_length=8, max_length=72)


class UserOut(BaseModel):
    id: str
    email: str | None
    name: str | None = None


# ---------- helpers ----------
def _user_from_claims(c: dict) -> UserOut:
    meta = c.get("user_metadata") or {}
    return UserOut(id=c["sub"], email=c.get("email"), name=meta.get("full_name"))


def _user_from_supabase(u: dict) -> UserOut:
    meta = u.get("user_metadata") or {}
    return UserOut(id=u["id"], email=u.get("email"), name=meta.get("full_name"))


def _set_session(response: Response, s: dict) -> None:
    common = dict(httponly=True, secure=config.COOKIE_SECURE, samesite="lax")
    response.set_cookie(ACCESS_COOKIE, s["access_token"], max_age=int(s.get("expires_in", 3600)), path="/", **common)
    # refresh token only travels to /api/auth/*
    response.set_cookie(REFRESH_COOKIE, s["refresh_token"], max_age=REFRESH_MAX_AGE, path="/api/auth", **common)


def _clear_session(response: Response) -> None:
    response.delete_cookie(ACCESS_COOKIE, path="/")
    response.delete_cookie(REFRESH_COOKIE, path="/api/auth")


def _raise(e: sb.SupabaseError, *, login: bool = False):
    """Translate Supabase errors into friendly, non-leaky messages."""
    c = e.code
    if c == "email_not_confirmed":
        raise HTTPException(403, "Please confirm your email first. Check your inbox for the link.")
    if c in ("invalid_credentials", "invalid_grant") or (login and e.status in (400, 401)):
        raise HTTPException(401, "Incorrect email or password.")
    if c in ("user_already_exists", "email_exists"):
        raise HTTPException(409, "An account with this email already exists. Try logging in.")
    if c == "weak_password":
        raise HTTPException(422, "That password is too weak. Use at least 8 characters with letters and numbers.")
    if e.status == 429 or c in ("over_email_send_rate_limit", "over_request_rate_limit"):
        raise HTTPException(429, "Too many attempts. Please wait a few minutes and try again.")
    if e.status == 503:
        raise HTTPException(503, e.message)
    if c in ("session_not_found", "refresh_token_not_found", "refresh_token_already_used", "bad_jwt"):
        raise HTTPException(401, "Your session has expired. Please log in again.")
    raise HTTPException(400, "Something went wrong. Please try again.")


# ---------- dependency used by every protected endpoint ----------
def current_user(
    request: Request,
    authorization: str | None = Header(default=None),
    sb_access: str | None = Cookie(default=None),
) -> UserOut:
    token = sb_access
    if authorization and authorization.lower().startswith("bearer "):
        token = authorization[7:]
    if not token:
        raise HTTPException(401, "Not logged in.")
    try:
        return _user_from_claims(sb.verify_access_token(token))
    except jwt.ExpiredSignatureError:
        raise HTTPException(401, "Session expired.")
    except (jwt.PyJWTError, Exception):  # bad signature, bad audience, JWKS fetch failure...
        raise HTTPException(401, "Invalid session.")


# ---------- endpoints ----------
@router.post("/signup", status_code=201, dependencies=[Depends(rate_limit)])
async def signup(data: SignupIn, response: Response):
    try:
        res = await sb.sign_up(data.email, data.password, data.name)
    except sb.SupabaseError as e:
        _raise(e)
    if res.get("access_token"):  # email confirmation switched off -> already logged in
        _set_session(response, res)
        return {"status": "logged_in", "user": _user_from_supabase(res["user"])}
    return {"status": "confirm_email", "message": "Almost there! We sent a confirmation link to your email."}


@router.post("/login", dependencies=[Depends(rate_limit)])
async def login(data: LoginIn, response: Response):
    try:
        res = await sb.sign_in(data.email, data.password)
    except sb.SupabaseError as e:
        _raise(e, login=True)
    _set_session(response, res)
    return {"user": _user_from_supabase(res["user"])}


@router.post("/refresh")
async def refresh(response: Response, sb_refresh: str | None = Cookie(default=None)):
    if not sb_refresh:
        raise HTTPException(401, "Not logged in.")
    try:
        res = await sb.refresh(sb_refresh)
    except sb.SupabaseError:
        _clear_session(response)
        raise HTTPException(401, "Your session has expired. Please log in again.")
    _set_session(response, res)
    return {"user": _user_from_supabase(res["user"])}


@router.post("/logout")
async def logout(response: Response, sb_access: str | None = Cookie(default=None)):
    if sb_access:
        try:
            await sb.sign_out(sb_access)
        except sb.SupabaseError:
            pass  # cookies are cleared regardless
    _clear_session(response)
    return {"status": "logged_out"}


@router.get("/me", response_model=UserOut)
def me(user: UserOut = Depends(current_user)):
    return user


@router.post("/forgot-password", dependencies=[Depends(rate_limit)])
async def forgot_password(data: ForgotIn):
    try:
        await sb.recover(data.email)
    except sb.SupabaseError as e:
        if e.status == 429:
            _raise(e)
        # Anything else is swallowed on purpose: never reveal whether an email has an account.
    return {"message": "If an account exists for that email, a reset link is on its way."}


@router.post("/reset-password", dependencies=[Depends(rate_limit)])
async def reset_password(data: ResetIn):
    """The reset email redirects to the site with a short-lived token; the site posts it here with the new password."""
    try:
        await sb.update_password(data.access_token, data.password)
    except sb.SupabaseError as e:
        if e.code in ("same_password",):
            raise HTTPException(422, "Please choose a password you haven't used before.")
        if e.status in (401, 403):
            raise HTTPException(401, "This reset link has expired. Please request a new one.")
        _raise(e)
    return {"message": "Password updated. You can log in now."}
