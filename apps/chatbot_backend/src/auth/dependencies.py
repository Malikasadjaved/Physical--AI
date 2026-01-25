from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer
from jose import jwt, JWTError
import logging

from .jwt import verify_token
from .models import UserInDB
from ..settings import settings

logger = logging.getLogger(__name__)

# OAuth2 scheme that extracts Bearer token from Authorization header
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/signin", auto_error=False)


async def get_current_user(token: str = Depends(oauth2_scheme)) -> UserInDB:
    """
    Extract and validate user from JWT token.
    Supports tokens from both SSO server and local generation.
    """
    if token is None:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Not authenticated",
            headers={"WWW-Authenticate": "Bearer"},
        )

    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    # Verify token and get user_id
    user_id = verify_token(token, credentials_exception)

    # Try to extract additional claims from token
    try:
        # Decode token to get claims (without verification since we already verified)
        payload = jwt.get_unverified_claims(token)
        email = payload.get("email", f"{user_id}@sso.user")
        name = payload.get("name")
        logger.info(f"Extracted user info - ID: {user_id}, Email: {email}")
    except JWTError:
        email = f"{user_id}@sso.user"
        name = None

    user = UserInDB(email=email, betterAuthId=user_id)
    return user


async def get_current_active_user(current_user: UserInDB = Depends(get_current_user)) -> UserInDB:
    """Get current active user. Can add additional checks here if needed."""
    return current_user


async def get_optional_user(token: str = Depends(oauth2_scheme)) -> UserInDB | None:
    """
    Optionally get user from token. Returns None if not authenticated.
    Useful for endpoints that work both with and without authentication.
    """
    if token is None:
        return None

    try:
        credentials_exception = HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Could not validate credentials",
        )
        user_id = verify_token(token, credentials_exception)

        # Extract email from token if available
        try:
            payload = jwt.get_unverified_claims(token)
            email = payload.get("email", f"{user_id}@sso.user")
        except JWTError:
            email = f"{user_id}@sso.user"

        return UserInDB(email=email, betterAuthId=user_id)
    except HTTPException:
        return None