import hmac
import time
from collections import defaultdict, deque

from fastapi import HTTPException, Request, Security
from fastapi.security import APIKeyHeader

from . import config

_api_key = APIKeyHeader(name="X-API-Key", auto_error=False)
_hits: dict[str, deque] = defaultdict(deque)


def rate_limit(request: Request):
    """Tiny in-memory per-IP limiter for public forms (resets on restart; fine for one process)."""
    ip = request.client.host if request.client else "unknown"
    now = time.monotonic()
    q = _hits[ip]
    while q and now - q[0] > 60:
        q.popleft()
    if len(q) >= config.RATE_LIMIT_PER_MINUTE:
        raise HTTPException(429, "Too many requests. Please try again in a minute.")
    q.append(now)


def require_admin(x_api_key: str | None = Security(_api_key)):
    x_api_key = x_api_key or ""
    if not config.ADMIN_API_KEY:
        raise HTTPException(503, "Admin access is not configured.")
    if not hmac.compare_digest(x_api_key, config.ADMIN_API_KEY):
        raise HTTPException(401, "Invalid API key.")
