from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from sqlalchemy.orm import Session

from . import config
from .db import Base, engine, get_db
from .models import Enquiry, Rsvp
from .auth import router as auth_router
from .schemas import EnquiryIn, EnquiryOut, EnquiryStatusUpdate, RsvpIn, RsvpOut
from .security import rate_limit, require_admin


@asynccontextmanager
async def lifespan(_: FastAPI):
    # Local SQLite dev: create tables automatically.
    # Postgres/Supabase: tables come from supabase/migrations (they enable Row Level Security),
    # so never auto-create them here.
    if config.IS_SQLITE:
        Base.metadata.create_all(engine)
    yield


app = FastAPI(title="Siruvanas API", version="1.0.0", lifespan=lifespan)
app.add_middleware(
    CORSMiddleware,
    allow_origins=config.CORS_ORIGINS,
    allow_credentials=True,  # lets the browser send the login cookies
    allow_methods=["GET", "POST", "PATCH"],
    allow_headers=["Content-Type", "X-API-Key"],
)


app.include_router(auth_router)


@app.get("/api/health")
def health():
    return {"status": "ok"}


# ---- Public ----------------------------------------------------------------

@app.post("/api/enquiries", status_code=201, dependencies=[Depends(rate_limit)])
def create_enquiry(data: EnquiryIn, db: Session = Depends(get_db)):
    row = Enquiry(**data.model_dump())
    db.add(row)
    db.commit()
    return {"id": row.id, "message": "Thank you! We'll be in touch soon."}


@app.post("/api/rsvp", status_code=201, dependencies=[Depends(rate_limit)])
def create_rsvp(data: RsvpIn, db: Session = Depends(get_db)):
    row = Rsvp(**{**data.model_dump(), "attending": data.attending == "yes"})
    db.add(row)
    db.commit()
    return {"id": row.id, "message": "Thank you for your reply!"}


# ---- Admin (X-API-Key header) ------------------------------------------------

@app.get("/api/admin/enquiries", response_model=list[EnquiryOut], dependencies=[Depends(require_admin)])
def list_enquiries(status: str | None = None, limit: int = 100, offset: int = 0, db: Session = Depends(get_db)):
    q = select(Enquiry).order_by(Enquiry.created_at.desc()).limit(min(limit, 500)).offset(offset)
    if status:
        q = q.where(Enquiry.status == status)
    return db.scalars(q).all()


@app.patch("/api/admin/enquiries/{enquiry_id}", response_model=EnquiryOut, dependencies=[Depends(require_admin)])
def update_enquiry(enquiry_id: int, body: EnquiryStatusUpdate, db: Session = Depends(get_db)):
    row = db.get(Enquiry, enquiry_id)
    if not row:
        raise HTTPException(404, "Enquiry not found.")
    row.status = body.status
    db.commit()
    return row


@app.get("/api/admin/rsvps", response_model=list[RsvpOut], dependencies=[Depends(require_admin)])
def list_rsvps(demo: str | None = None, limit: int = 200, offset: int = 0, db: Session = Depends(get_db)):
    q = select(Rsvp).order_by(Rsvp.created_at.desc()).limit(min(limit, 500)).offset(offset)
    if demo:
        q = q.where(Rsvp.demo == demo)
    return db.scalars(q).all()
