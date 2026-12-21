import os

os.environ["DATABASE_URL"] = "sqlite:///./test_auth.db"
os.environ["RATE_LIMIT_PER_MINUTE"] = "1000"

import time

import jwt
import pytest
from cryptography.hazmat.primitives.asymmetric import ec
from fastapi.testclient import TestClient

from app import supabase_auth as sb
from app.main import app

KEY = ec.generate_private_key(ec.SECP256R1())


def make_token(**over):
    claims = {
        "sub": "user-123", "email": "a@b.com", "aud": "authenticated", "iss": sb.AUTH,
        "exp": int(time.time()) + 3600, "user_metadata": {"full_name": "Ananya"},
    }
    claims.update(over)
    return jwt.encode(claims, KEY, algorithm="ES256", headers={"kid": "k1"})


class FakeKey:
    key = KEY.public_key()


@pytest.fixture(autouse=True)
def fake_jwks(monkeypatch):
    monkeypatch.setattr(sb._jwks, "get_signing_key_from_jwt", lambda t: FakeKey())


@pytest.fixture()
def client():
    with TestClient(app) as c:
        yield c


def session_payload():
    return {
        "access_token": make_token(), "refresh_token": "r-tok", "expires_in": 3600,
        "user": {"id": "user-123", "email": "a@b.com", "user_metadata": {"full_name": "Ananya"}},
    }


def test_signup_needs_email_confirmation(client, monkeypatch):
    async def fake(email, password, name):
        assert name == "Ananya"
        return {"id": "user-123", "email": email}  # no session -> confirmation required
    monkeypatch.setattr(sb, "sign_up", fake)
    r = client.post("/api/auth/signup", json={"name": "Ananya", "email": "a@b.com", "password": "Passw0rd!"})
    assert r.status_code == 201 and r.json()["status"] == "confirm_email"
    assert "sb_access" not in r.cookies


def test_signup_validation(client):
    assert client.post("/api/auth/signup", json={"name": "A", "email": "nope", "password": "Passw0rd!"}).status_code == 422
    assert client.post("/api/auth/signup", json={"name": "A", "email": "a@b.com", "password": "short"}).status_code == 422


def test_signup_existing_account(client, monkeypatch):
    async def fake(*a):
        raise sb.SupabaseError(422, "user_already_exists", "x")
    monkeypatch.setattr(sb, "sign_up", fake)
    r = client.post("/api/auth/signup", json={"name": "A", "email": "a@b.com", "password": "Passw0rd!"})
    assert r.status_code == 409


def test_login_sets_httponly_cookies_then_me_then_logout(client, monkeypatch):
    async def fake_in(email, password):
        return session_payload()
    async def fake_out(token):
        return None
    monkeypatch.setattr(sb, "sign_in", fake_in)
    monkeypatch.setattr(sb, "sign_out", fake_out)

    r = client.post("/api/auth/login", json={"email": "a@b.com", "password": "Passw0rd!"})
    assert r.status_code == 200 and r.json()["user"]["name"] == "Ananya"
    set_cookie = " ".join(r.headers.get_list("set-cookie")).lower()
    assert "sb_access=" in set_cookie and "sb_refresh=" in set_cookie and "httponly" in set_cookie
    assert "access_token" not in r.text  # tokens never appear in the JSON body

    me = client.get("/api/auth/me")
    assert me.status_code == 200 and me.json()["email"] == "a@b.com"

    assert client.post("/api/auth/logout").status_code == 200
    assert client.get("/api/auth/me").status_code == 401


def test_login_wrong_password_and_unconfirmed(client, monkeypatch):
    async def bad(*a):
        raise sb.SupabaseError(400, "invalid_credentials", "x")
    monkeypatch.setattr(sb, "sign_in", bad)
    assert client.post("/api/auth/login", json={"email": "a@b.com", "password": "nope"}).status_code == 401

    async def unconfirmed(*a):
        raise sb.SupabaseError(400, "email_not_confirmed", "x")
    monkeypatch.setattr(sb, "sign_in", unconfirmed)
    r = client.post("/api/auth/login", json={"email": "a@b.com", "password": "Passw0rd!"})
    assert r.status_code == 403 and "confirm" in r.json()["detail"].lower()


def test_me_rejects_bad_tokens(client):
    assert client.get("/api/auth/me").status_code == 401
    assert client.get("/api/auth/me", headers={"Authorization": "Bearer garbage"}).status_code == 401
    expired = make_token(exp=int(time.time()) - 10)
    assert client.get("/api/auth/me", headers={"Authorization": f"Bearer {expired}"}).status_code == 401
    wrong_aud = make_token(aud="anon")
    assert client.get("/api/auth/me", headers={"Authorization": f"Bearer {wrong_aud}"}).status_code == 401
    assert client.get("/api/auth/me", headers={"Authorization": f"Bearer {make_token()}"}).status_code == 200


def test_refresh_flow(client, monkeypatch):
    assert client.post("/api/auth/refresh").status_code == 401  # no cookie
    async def fake(tok):
        assert tok == "old-r"
        return session_payload()
    monkeypatch.setattr(sb, "refresh", fake)
    client.cookies.set("sb_refresh", "old-r", path="/api/auth")
    r = client.post("/api/auth/refresh")
    assert r.status_code == 200 and "sb_access=" in " ".join(r.headers.get_list("set-cookie"))


def test_forgot_password_never_reveals_accounts(client, monkeypatch):
    async def boom(email):
        raise sb.SupabaseError(400, "user_not_found", "x")
    monkeypatch.setattr(sb, "recover", boom)
    r = client.post("/api/auth/forgot-password", json={"email": "ghost@b.com"})
    assert r.status_code == 200 and "if an account exists" in r.json()["message"].lower()


def test_reset_password(client, monkeypatch):
    called = {}
    async def fake(token, pw):
        called["pw"] = pw
        return {}
    monkeypatch.setattr(sb, "update_password", fake)
    r = client.post("/api/auth/reset-password", json={"access_token": "x" * 30, "password": "NewPassw0rd!"})
    assert r.status_code == 200 and called["pw"] == "NewPassw0rd!"

    async def expired(token, pw):
        raise sb.SupabaseError(401, "bad_jwt", "x")
    monkeypatch.setattr(sb, "update_password", expired)
    assert client.post("/api/auth/reset-password", json={"access_token": "x" * 30, "password": "NewPassw0rd!"}).status_code == 401
