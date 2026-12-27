# Siruvanas

**Beautiful websites for small businesses, and personalised digital invitations for life's big moments.**

Siruvanas is a creative studio website. It presents the studio's services, lets visitors explore live sample invitations, collects enquiries and RSVPs, and gives clients an account (signup, login, password reset).

It is built mobile-first, since most visitors arrive from Instagram and WhatsApp.

## Features

**Public site**
- Home page with a hero, business-website services, celebration types, a how-to-order flow, packages and FAQs
- Packages page with tabs for *businesses* and *celebrations*
- "Our Work": three working sample invitations (wedding, birthday, baby shower) with a live countdown, event schedule, Google Maps links, photo gallery and a working RSVP form
- Contact / enquiry form with an Instagram fallback
- Mobile experience: swipeable card rows, full-screen first section on every page, floating Instagram button, scroll-progress bar

**Accounts**
- Login and signup in a popup that opens over the current page, so visitors never lose their place
- Buttons like "Get your website" or "Choose this" ask logged-out visitors to log in first, then continue to where they were heading
- Email confirmation, forgot password and reset password
- Sessions stored in httpOnly cookies, so page scripts never see tokens

**API**
- Enquiries and RSVPs, with input validation and per-IP rate limiting
- Admin endpoints (API-key protected) to list enquiries and RSVPs and update an enquiry's status
- Auth endpoints that proxy Supabase Auth and verify its JWTs (ES256 via JWKS)

## Tech stack

| Layer | Tools |
|---|---|
| Frontend | React 19, Vite, React Router, Tailwind CSS v4, Framer Motion |
| Backend | FastAPI, SQLAlchemy 2, Pydantic, httpx, PyJWT |
| Auth | Supabase Auth |
| Database | SQLite for local development; Supabase Postgres via migrations in `supabase/` |
| Tests | pytest (13 backend tests) |

## Project structure

```
frontend/   React app (pages, components, Tailwind theme, auth context)
backend/    FastAPI app (enquiries, RSVPs, auth) and tests
supabase/   Supabase CLI project: config and SQL migrations
```

## Getting started

**Prerequisites:** Node.js 20+, Python 3.11+

### 1. Backend
```bash
cd backend
python -m venv .venv
.venv\Scripts\activate            # macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env              # then edit: set ADMIN_API_KEY at minimum
uvicorn app.main:app --reload --port 8000
```
API docs: http://localhost:8000/docs

### 2. Frontend
```bash
cd frontend
npm install
npm run dev                       # http://localhost:5173 (proxies /api to port 8000)
npm run dev:phone                 # same, but reachable from your phone on the same Wi-Fi
```

### 3. Tests
```bash
cd backend
pytest
```

## Configuration

Backend settings live in `backend/.env` (git-ignored; see `backend/.env.example`):

| Variable | Purpose |
|---|---|
| `ADMIN_API_KEY` | Enables the `/api/admin/*` endpoints |
| `DATABASE_URL` | Leave unset for local SQLite, or use a Supabase Postgres connection string |
| `CORS_ORIGINS` | Allowed frontend origins (default `http://localhost:5173`) |
| `FRONTEND_URL` | Where email links (confirm / reset) send people back to |
| `COOKIE_SECURE` | Set `true` in production (HTTPS) |

Supabase Auth only needs the project URL and *publishable* key, which are public by design. **Never commit database passwords or secret keys.**

For email links to return to your site, add your site URL and the `/login` and `/reset-password` pages under *Authentication → URL Configuration* in the Supabase dashboard.

## API overview

| Method | Path | Description |
|---|---|---|
| POST | `/api/enquiries` | Submit an enquiry |
| POST | `/api/rsvp` | Submit an RSVP for a sample invitation |
| POST | `/api/auth/signup`, `/login`, `/logout`, `/refresh` | Account session |
| GET | `/api/auth/me` | Current user |
| POST | `/api/auth/forgot-password`, `/reset-password` | Password recovery |
| GET / PATCH | `/api/admin/enquiries`, `/api/admin/rsvps` | Admin (requires `X-API-Key`) |

## Status and roadmap

- [x] Marketing site, sample invitations, enquiry and RSVP forms
- [x] Signup, login and password reset on Supabase Auth
- [x] Database migration for enquiries and RSVPs (Row Level Security on, no public access)
- [ ] Connect the API to Supabase Postgres (currently runs on local SQLite)
- [ ] Link enquiries to the logged-in user and show them on the account page
- [ ] Admin dashboard
- [ ] Email or WhatsApp alerts for new enquiries
- [ ] A small-business sample site alongside the invitation demos

## License

Not yet specified. Add a `LICENSE` file before accepting contributions.
