"""Thin client for Supabase Auth (GoTrue) REST + JWT verification.

Only the *publishable* key is used here, exactly like a browser would. No secret key is needed.
"""
import ssl

import httpx
import jwt
from jwt import PyJWKClient

from . import config

AUTH = f"{config.SUPABASE_URL}/auth/v1"
_HEADERS = {"apikey": config.SUPABASE_PUBLISHABLE_KEY, "Content-Type": "application/json"}
_jwks = PyJWKClient(config.SUPABASE_JWKS_URL, cache_keys=True, lifespan=3600)


try:  # use the operating system's trusted certificates (needed behind corporate proxies)
    import truststore

    _VERIFY = truststore.SSLContext(ssl.PROTOCOL_TLS_CLIENT)
except ImportError:  # falls back to httpx's bundled certificates
    _VERIFY = True


class SupabaseError(Exception):
    def __init__(self, status: int, code: str, message: str):
        self.status, self.code, self.message = status, code, message


async def _call(method: str, path: str, *, json=None, params=None, token: str | None = None) -> dict:
    headers = dict(_HEADERS)
    if token:
        headers["Authorization"] = f"Bearer {token}"
    try:
        async with httpx.AsyncClient(timeout=15, verify=_VERIFY) as client:
            r = await client.request(method, f"{AUTH}{path}", json=json, params=params, headers=headers)
    except httpx.HTTPError as e:
        raise SupabaseError(503, "unavailable", "Sign-in service is unreachable. Please try again.") from e
    body = r.json() if r.content else {}
    if r.status_code >= 400:
        raise SupabaseError(r.status_code, body.get("error_code") or body.get("code") or "error", body.get("msg") or body.get("message") or "Request failed")
    return body


async def sign_up(email: str, password: str, name: str) -> dict:
    return await _call(
        "POST", "/signup", json={"email": email, "password": password, "data": {"full_name": name}},
        params={"redirect_to": f"{config.FRONTEND_URL}/login?confirmed=1"},
    )


async def sign_in(email: str, password: str) -> dict:
    return await _call("POST", "/token", params={"grant_type": "password"}, json={"email": email, "password": password})


async def refresh(refresh_token: str) -> dict:
    return await _call("POST", "/token", params={"grant_type": "refresh_token"}, json={"refresh_token": refresh_token})


async def recover(email: str) -> dict:
    return await _call("POST", "/recover", json={"email": email}, params={"redirect_to": f"{config.FRONTEND_URL}/reset-password"})


async def update_password(access_token: str, password: str) -> dict:
    return await _call("PUT", "/user", json={"password": password}, token=access_token)


async def sign_out(access_token: str) -> None:
    await _call("POST", "/logout", token=access_token, params={"scope": "local"})


def verify_access_token(token: str) -> dict:
    """Verify signature (ES256 via JWKS), expiry, audience and issuer. Raises jwt.PyJWTError if invalid."""
    key = _jwks.get_signing_key_from_jwt(token).key
    return jwt.decode(
        token, key, algorithms=["ES256", "RS256"], audience="authenticated", issuer=f"{AUTH}",
        options={"require": ["exp", "sub"]},
    )
