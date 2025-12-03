import uuid

from fastapi_users import FastAPIUsers, schemas
from fastapi_users.authentication import AuthenticationBackend, BearerTransport, JWTStrategy
from fastapi_users.router import get_register_router, get_reset_password_router, get_verify_router
from pydantic import Field
from typing import Optional

from apps.api.db.user import get_user_db
from apps.api.models.user import User

class UserCreate(schemas.BaseUserCreate):
    first_name: str
    last_name: str
    software_background: Optional[str] = Field(None, max_length=512)
    hardware_background: Optional[str] = Field(None, max_length=512)

import os

SECRET = os.getenv("AUTH_SECRET", "a_very_secret_key_for_dev_only") # TODO: Replace with a strong, production-ready secret from env

def get_jwt_strategy() -> JWTStrategy:
    return JWTStrategy(secret=SECRET, lifetime_seconds=3600)

auth_backend = AuthenticationBackend(
    name="jwt",
    transport=BearerTransport(tokenUrl="auth/jwt/login"),
    get_strategy=get_jwt_strategy,
)

fastapi_users = FastAPIUsers[User, uuid.UUID](
    get_user_db,
    [auth_backend],
)

auth_router = fastapi_users.get_auth_router(auth_backend)
register_router = get_register_router(fastapi_users, UserCreate)
reset_password_router = get_reset_password_router(fastapi_users)
verify_router = get_verify_router(fastapi_users)
