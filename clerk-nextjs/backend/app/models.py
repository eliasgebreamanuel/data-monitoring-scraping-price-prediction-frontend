from sqlmodel import SQLModel, Field
from typing import Optional
import datetime
import uuid

class User(SQLModel, table=True):
    id: uuid.UUID = Field(default_factory=uuid.uuid4, primary_key=True)
    clerk_user_id: str = Field(index=True, unique=True)
    email: str = Field(index=True)
    first_name: str
    middle_name: Optional[str] = None
    last_name: str
    clerk_token: Optional[str] = None
    created_at: datetime.datetime = Field(default_factory=datetime.datetime.utcnow)
    updated_at: Optional[datetime.datetime] = None
