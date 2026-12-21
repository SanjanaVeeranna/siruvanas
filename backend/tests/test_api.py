import os

os.environ["DATABASE_URL"] = "sqlite:///./test.db"
os.environ["ADMIN_API_KEY"] = "secret"
os.environ["RATE_LIMIT_PER_MINUTE"] = "1000"

import pytest
from fastapi.testclient import TestClient

from app.db import Base, engine
from app.main import app


@pytest.fixture()
def client():
    Base.metadata.drop_all(engine)
    with TestClient(app) as c:  # lifespan creates tables
        yield c


ENQ = {"name": "Ananya", "contact": "+91 99999 99999", "occasion": "Wedding", "package": "website", "event_date": "", "message": "Hi"}
H = {"X-API-Key": "secret"}


def test_enquiry_roundtrip_and_empty_date(client):
    r = client.post("/api/enquiries", json=ENQ)
    assert r.status_code == 201
    rows = client.get("/api/admin/enquiries", headers=H).json()
    assert len(rows) == 1 and rows[0]["event_date"] is None and rows[0]["status"] == "new"


def test_enquiry_validation(client):
    assert client.post("/api/enquiries", json={**ENQ, "package": "gold"}).status_code == 422
    assert client.post("/api/enquiries", json={**ENQ, "package": "bizsite"}).status_code == 201
    assert client.post("/api/enquiries", json={**ENQ, "name": "  "}).status_code == 422


def test_rsvp(client):
    r = client.post("/api/rsvp", json={"demo": "wedding", "name": "Ravi", "attending": "yes", "guests": 3})
    assert r.status_code == 201
    rows = client.get("/api/admin/rsvps?demo=wedding", headers=H).json()
    assert rows[0]["attending"] is True and rows[0]["guests"] == 3
    assert client.post("/api/rsvp", json={"demo": "x", "name": "R", "attending": "maybe"}).status_code == 422


def test_admin_requires_key_and_status_update(client):
    assert client.get("/api/admin/enquiries").status_code == 401
    assert client.get("/api/admin/enquiries", headers={"X-API-Key": "nope"}).status_code == 401
    eid = client.post("/api/enquiries", json=ENQ).json()["id"]
    r = client.patch(f"/api/admin/enquiries/{eid}", json={"status": "contacted"}, headers=H)
    assert r.json()["status"] == "contacted"
    assert client.patch("/api/admin/enquiries/999", json={"status": "closed"}, headers=H).status_code == 404
