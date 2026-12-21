# Siruvanas API (FastAPI)

## Run
```
cd backend
python -m venv .venv
.venv\Scripts\activate          # Windows
pip install -r requirements.txt
set ADMIN_API_KEY=your-long-random-key   # PowerShell: $env:ADMIN_API_KEY="..."
uvicorn app.main:app --reload --port 8000
```
Docs: http://localhost:8000/docs. The frontend dev server proxies `/api` here.

## Endpoints
| Method | Path | Auth | Purpose |
|---|---|---|---|
| GET | /api/health | – | liveness |
| POST | /api/enquiries | – (rate-limited) | contact form |
| POST | /api/rsvp | – (rate-limited) | invitation RSVP |
| GET | /api/admin/enquiries?status= | X-API-Key | list enquiries |
| PATCH | /api/admin/enquiries/{id} | X-API-Key | set status (new, contacted, in_progress, delivered, closed) |
| GET | /api/admin/rsvps?demo= | X-API-Key | list RSVPs |

Env vars: see `.env.example` (not auto-loaded; set them in the shell or your host). Tests: `pytest`.

Data is stored in SQLite (`siruvanas.db`); set `DATABASE_URL` for Postgres in production.

## Using Supabase Postgres
1. Tables live in `../supabase/migrations` (Row Level Security on, no public policies). Push them with the Supabase CLI (see below); the API never auto-creates tables on Postgres.
2. Create `backend/.env` (git-ignored) from `.env.example` and set `DATABASE_URL` to the **session pooler** string with your database password.
3. Start the API as usual. Leave `DATABASE_URL` unset to use local SQLite instead.

Supabase CLI (installed in `frontend/`): from `frontend`, `npx supabase login`, then `npx supabase link --project-ref cnnsmntdyqluoqzsymfv --workdir ..`, preview with `npx supabase db push --dry-run --workdir ..`.

## Login & signup (Supabase Auth)
Accounts live in Supabase Auth; FastAPI is the only thing the website talks to. Sessions are httpOnly cookies, so page scripts never see tokens.

| Method | Path | Purpose |
|---|---|---|
| POST | /api/auth/signup | create account (sends a confirmation email) |
| POST | /api/auth/login | log in, sets cookies |
| POST | /api/auth/refresh | renew the session from the refresh cookie |
| POST | /api/auth/logout | end the session, clears cookies |
| GET | /api/auth/me | current user (401 if not logged in) |
| POST | /api/auth/forgot-password | email a reset link (never reveals if an account exists) |
| POST | /api/auth/reset-password | set a new password using the token from the reset email |

Protect any endpoint with `user = Depends(current_user)` from `app/auth.py`. Tokens are verified against the project's JWKS (ES256), including expiry, audience and issuer.
In Supabase dashboard > Authentication > URL Configuration add `http://localhost:5173` as the Site URL and `http://localhost:5173/login` and `http://localhost:5173/reset-password` as Redirect URLs (and your real domain later).
