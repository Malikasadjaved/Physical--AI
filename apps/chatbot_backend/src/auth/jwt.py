from datetime import datetime, timedelta
from typing import Optional
import logging

from jose import JWTError, jwt
from pydantic import ValidationError

from ..settings import settings

logger = logging.getLogger(__name__)


def create_access_token(
    data: dict, expires_delta: Optional[timedelta] = None
):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(
        to_encode, settings.JWT_SECRET_KEY, algorithm=settings.ALGORITHM
    )
    return encoded_jwt


def create_refresh_token(
    data: dict, expires_delta: Optional[timedelta] = None
):
    to_encode = data.copy()
    if expires_delta:
        expire = datetime.utcnow() + expires_delta
    else:
        expire = datetime.utcnow() + timedelta(days=settings.REFRESH_TOKEN_EXPIRE_DAYS)
    to_encode.update({"exp": expire})
    encoded_jwt = jwt.encode(
        to_encode, settings.JWT_SECRET_KEY, algorithm=settings.ALGORITHM
    )
    return encoded_jwt


def verify_token(token: str, credentials_exception):
    """
    Verify JWT token. Tries SSO server secret first, then falls back to local secret.
    This allows tokens from both the SSO server and locally generated tokens to work.
    """
    # First, try to verify with SSO server secret (tokens from betterauth-sso)
    try:
        payload = jwt.decode(
            token,
            settings.SSO_JWT_SECRET,
            algorithms=[settings.ALGORITHM],
            options={"verify_aud": False}  # Don't verify audience claim
        )
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
        logger.info(f"Token verified with SSO secret for user: {user_id}")
        return user_id
    except JWTError as e:
        logger.debug(f"SSO token verification failed: {e}, trying local secret")

    # Fall back to local JWT secret
    try:
        payload = jwt.decode(
            token, settings.JWT_SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        user_id: str = payload.get("sub")
        if user_id is None:
            raise credentials_exception
        logger.info(f"Token verified with local secret for user: {user_id}")
        return user_id
    except JWTError:
        raise credentials_exception
    except ValidationError:
        raise credentials_exception


def decode_token_payload(token: str) -> Optional[dict]:
    """
    Decode token payload without verification (for debugging).
    Returns None if token is invalid.
    """
    try:
        # Decode without verification to inspect payload
        payload = jwt.get_unverified_claims(token)
        return payload
    except JWTError:
        return None