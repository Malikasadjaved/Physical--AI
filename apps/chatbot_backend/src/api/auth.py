from datetime import timedelta

from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import OAuth2PasswordRequestForm

from ..auth.jwt import (
    create_access_token,
    create_refresh_token,
    verify_token,
)
from ..auth.models import Token, UserCreate
from ..auth.service import better_auth_service
from ..settings import settings


auth_router = APIRouter(prefix="/auth", tags=["auth"])


@auth_router.post("/signup", response_model=Token)
async def signup_for_access_token(user_data: UserCreate):
    try:
        better_auth_user = await better_auth_service.signup(
            user_data.email, user_data.password
        )
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to register with Better-Auth service: {e}",
        )

    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={
            "sub": better_auth_user.id,
            "email": better_auth_user.email
        },
        expires_delta=access_token_expires,
    )
    refresh_token_expires = timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    refresh_token = create_refresh_token(
        data={
            "sub": better_auth_user.id,
            "email": better_auth_user.email
        },
        expires_delta=refresh_token_expires,
    )
    return {"access_token": access_token, "token_type": "bearer", "refresh_token": refresh_token}


@auth_router.post("/signin", response_model=Token)
async def signin_for_access_token(
    form_data: OAuth2PasswordRequestForm = Depends(),
):
    try:
        better_auth_user = await better_auth_service.signin(
            form_data.username, form_data.password
        )
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to sign in with Better-Auth service: {e}",
        )

    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = create_access_token(
        data={
            "sub": better_auth_user.id,
            "email": better_auth_user.email
        },
        expires_delta=access_token_expires,
    )
    refresh_token_expires = timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    refresh_token = create_refresh_token(
        data={
            "sub": better_auth_user.id,
            "email": better_auth_user.email
        },
        expires_delta=refresh_token_expires,
    )
    return {"access_token": access_token, "token_type": "bearer", "refresh_token": refresh_token}


@auth_router.post("/refresh", response_model=Token)
async def refresh_access_token(refresh_token: str):
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Invalid refresh token",
        headers={"WWW-Authenticate": "Bearer"},
    )
    user_id = verify_token(refresh_token, credentials_exception)

    # In a real app, you would verify the refresh token against a database
    # to ensure it hasn't been revoked and is associated with the user_id

    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    new_access_token = create_access_token(
        data={
            "sub": user_id,
        },
        expires_delta=access_token_expires,
    )
    return {"access_token": new_access_token, "token_type": "bearer"}


@auth_router.post("/logout", status_code=status.HTTP_204_NO_CONTENT)
async def logout(refresh_token: str):
    try:
        await better_auth_service.invalidate_token(refresh_token)
    except HTTPException as e:
        raise e
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Failed to invalidate token with Better-Auth service: {e}",
        )
    return

