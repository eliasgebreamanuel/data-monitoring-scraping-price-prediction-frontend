from fastapi import FastAPI, Header, HTTPException, Request
from fastapi.responses import JSONResponse
from pydantic import BaseModel, EmailStr
from sqlmodel import select
from .db import async_session, engine
from .models import User
import os

app = FastAPI(title="User register service")

INTERNAL_SECRET = os.getenv("BACKEND_INTERNAL_SECRET")

class UserRegister(BaseModel):
    firstName: str
    middleName: str | None = None
    lastName: str
    email: EmailStr
    clerk_user_id: str
    token: str | None = None

@app.on_event("startup")
async def on_startup():
    # create tables if not exists (use migrations for production)
    async with engine.begin() as conn:
        await conn.run_sync(lambda sync_conn: User.metadata.create_all(bind=sync_conn))

@app.post("/user/register")
async def register(payload: UserRegister, x_internal_secret: str | None = Header(None)):
    if INTERNAL_SECRET and x_internal_secret != INTERNAL_SECRET:
        raise HTTPException(status_code=403, detail="Invalid internal secret")

    async with async_session() as session:
        async with session.begin():
            q = select(User).where(User.clerk_user_id == payload.clerk_user_id)
            res = await session.exec(q)
            existing = res.one_or_none()
            if existing:
                changed = False
                if existing.email != payload.email:
                    existing.email = payload.email
                    changed = True
                if existing.first_name != payload.firstName:
                    existing.first_name = payload.firstName
                    changed = True
                if (existing.middle_name or "") != (payload.middleName or ""):
                    existing.middle_name = payload.middleName
                    changed = True
                if existing.last_name != payload.lastName:
                    existing.last_name = payload.lastName
                    changed = True
                if payload.token:
                    existing.clerk_token = payload.token
                    changed = True
                if changed:
                    session.add(existing)
                return JSONResponse(status_code=200, content={"user_uuid": str(existing.id)})

            # create new
            user = User(
                clerk_user_id=payload.clerk_user_id,
                email=payload.email,
                first_name=payload.firstName,
                middle_name=payload.middleName,
                last_name=payload.lastName,
                clerk_token=payload.token,
            )
            session.add(user)
            await session.flush()
            return JSONResponse(status_code=201, content={"user_uuid": str(user.id)})

@app.exception_handler(Exception)
async def generic_exception_handler(request: Request, exc: Exception):
    return JSONResponse(status_code=500, content={"message": str(exc)})
