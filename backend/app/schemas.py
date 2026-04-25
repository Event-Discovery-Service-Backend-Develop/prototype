from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class ConferenceSchema(BaseModel):
    id: int
    title: str
    description: Optional[str]
    start_date: Optional[datetime]
    end_date: Optional[datetime]
    location: Optional[str]
    url: str
    tags: Optional[str]
    is_predatory: Optional[bool] = False

    class Config:
        from_attributes = True

class UserCreate(BaseModel):
    username: str
    password: str

class UserProfile(BaseModel):
    email: str
    is_staff: bool

class ParserLogSchema(BaseModel):
    id: int
    created_at: datetime
    status: Optional[str]
    message: Optional[str]

    class Config:
        from_attributes = True

class Token(BaseModel):
    access_token: str
    token_type: str