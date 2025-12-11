from typing import Optional
from pydantic import BaseModel, EmailStr


class UserBase(BaseModel):
    email: EmailStr


class UserCreate(UserBase):
    password: str
    # onboardingData: Optional[dict] = None # Will add if needed


class UserInDB(UserBase):
    betterAuthId: str
    # roles: list[str] = ["user"] # Will add if needed

    class Config:
        from_attributes = True


class Token(BaseModel):
    access_token: str
    token_type: str


class TokenData(BaseModel):
    userId: Optional[str] = None


class BetterAuthUser(BaseModel):
    id: str
    email: EmailStr
    # Add other fields as provided by better-auth service if needed
