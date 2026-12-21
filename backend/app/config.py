import os
from urllib.parse import quote

from dotenv import load_dotenv

# Loads backend/.env if present (real environment variables still win).
load_dotenv()


def _db_url() -> str:
    url = os.getenv("DATABASE_URL", "sqlite:///./siruvanas.db")
    # Supabase hands out "postgresql://..."; make SQLAlchemy use the psycopg 3 driver.
    if url.startswith("postgres://"):
        url = "postgresql://" + url[len("postgres://"):]
    if url.startswith("postgresql://"):
        url = "postgresql+psycopg://" + _encode_password(url[len("postgresql://"):])
    return url


def _encode_password(rest: str) -> str:
    """Make passwords with raw symbols (@ # / ? ...) safe: the host is whatever follows the LAST '@'."""
    userinfo, sep, hostpart = rest.rpartition("@")
    if not sep or ":" not in userinfo:
        return rest
    user, _, password = userinfo.partition(":")
    return f"{user}:{quote(password, safe='%')}@{hostpart}"


DATABASE_URL = _db_url()
IS_SQLITE = DATABASE_URL.startswith("sqlite")
# Required to use /api/admin/* endpoints. If unset, those endpoints return 503.
ADMIN_API_KEY = os.getenv("ADMIN_API_KEY", "")
CORS_ORIGINS = [o.strip() for o in os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",") if o.strip()]
# Public form submissions allowed per IP per minute
RATE_LIMIT_PER_MINUTE = int(os.getenv("RATE_LIMIT_PER_MINUTE", "10"))

# ---- Supabase Auth (public values; safe to keep in code, override with env if needed) ----
SUPABASE_URL = os.getenv("SUPABASE_URL", "https://cnnsmntdyqluoqzsymfv.supabase.co").rstrip("/")
SUPABASE_PUBLISHABLE_KEY = os.getenv("SUPABASE_PUBLISHABLE_KEY", "sb_publishable_UVUxu6uQluxvfEXOi-fNgA_mQHV1rZ9")
SUPABASE_JWKS_URL = os.getenv("SUPABASE_JWKS_URL", f"{SUPABASE_URL}/auth/v1/.well-known/jwks.json")
# Where the website lives; email links (confirm / reset) send people back here.
FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173").rstrip("/")
# Set COOKIE_SECURE=true in production (HTTPS only).
COOKIE_SECURE = os.getenv("COOKIE_SECURE", "false").lower() == "true"
