from datetime import date, datetime
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field, field_validator

Package = Literal["ecard", "website", "premium", "bizstart", "bizsite", "bizplus"]
Status = Literal["new", "contacted", "in_progress", "delivered", "closed"]


class _Base(BaseModel):
    model_config = ConfigDict(str_strip_whitespace=True)


class EnquiryIn(_Base):
    name: str = Field(min_length=1, max_length=120)
    contact: str = Field(min_length=3, max_length=200)
    occasion: str = Field(min_length=1, max_length=80)
    package: Package
    event_date: date | None = None
    message: str = Field(default="", max_length=3000)

    @field_validator("event_date", mode="before")
    @classmethod
    def empty_date_is_none(cls, v):
        return None if v == "" else v  # the HTML date input sends "" when unset


class EnquiryOut(EnquiryIn):
    model_config = ConfigDict(from_attributes=True)
    id: int
    status: Status
    created_at: datetime


class EnquiryStatusUpdate(BaseModel):
    status: Status


class RsvpIn(_Base):
    demo: str = Field(min_length=1, max_length=40, pattern=r"^[a-z0-9_-]+$")
    name: str = Field(min_length=1, max_length=120)
    attending: Literal["yes", "no"]
    guests: int = Field(default=1, ge=1, le=20)
    message: str = Field(default="", max_length=1000)


class RsvpOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)
    id: int
    demo: str
    name: str
    attending: bool
    guests: int
    message: str
    created_at: datetime
