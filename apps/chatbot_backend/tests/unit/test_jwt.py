import pytest
from datetime import timedelta
from apps.chatbot_backend.src.auth.jwt import create_access_token, create_refresh_token, verify_token
from apps.chatbot_backend.src.auth.models import TokenData
from fastapi import HTTPException
from apps.chatbot_backend.settings import Settings

# Mock settings for testing
settings = Settings(
    JWT_SECRET_KEY="test_secret_key",
    ALGORITHM="HS256",
    ACCESS_TOKEN_EXPIRE_MINUTES=1,
    REFRESH_TOKEN_EXPIRE_DAYS=1,
    BETTER_AUTH_CLIENT_ID="test_client_id",
    BETTER_AUTH_CLIENT_SECRET="test_client_secret"
)

@pytest.fixture
def jwt_settings():
    return settings

def test_create_access_token(jwt_settings):
    data = {"sub": "testuser", "scopes": ["read", "write"]}
    token = create_access_token(data, jwt_settings.JWT_SECRET_KEY, jwt_settings.ALGORITHM, timedelta(minutes=jwt_settings.ACCESS_TOKEN_EXPIRE_MINUTES))
    assert isinstance(token, str)
    assert len(token) > 0

def test_create_refresh_token(jwt_settings):
    data = {"sub": "testuser"}
    token = create_refresh_token(data, jwt_settings.JWT_SECRET_KEY, jwt_settings.ALGORITHM, timedelta(days=jwt_settings.REFRESH_TOKEN_EXPIRE_DAYS))
    assert isinstance(token, str)
    assert len(token) > 0

def test_verify_valid_token(jwt_settings):
    data = {"sub": "testuser"}
    token = create_access_token(data, jwt_settings.JWT_SECRET_KEY, jwt_settings.ALGORITHM, timedelta(minutes=jwt_settings.ACCESS_TOKEN_EXPIRE_MINUTES))
    token_data = verify_token(token, jwt_settings.JWT_SECRET_KEY, jwt_settings.ALGORITHM, HTTPException(status_code=401, detail="Invalid token"))
    assert token_data.username == "testuser"

def test_verify_expired_token(jwt_settings):
    data = {"sub": "testuser"}
    # Create an expired token by setting expires_delta to a negative value
    expired_token = create_access_token(data, jwt_settings.JWT_SECRET_KEY, jwt_settings.ALGORITHM, timedelta(minutes=-1))

    with pytest.raises(HTTPException) as excinfo:
        verify_token(expired_token, jwt_settings.JWT_SECRET_KEY, jwt_settings.ALGORITHM, HTTPException(status_code=401, detail="Token expired"))
    assert excinfo.value.status_code == 401
    assert excinfo.value.detail == "Token expired"

def test_verify_invalid_signature_token(jwt_settings):
    data = {"sub": "testuser"}
    token = create_access_token(data, jwt_settings.JWT_SECRET_KEY, jwt_settings.ALGORITHM, timedelta(minutes=jwt_settings.ACCESS_TOKEN_EXPIRE_MINUTES))

    # Tamper with the token to invalidate its signature
    tampered_token = token + "tamper"

    with pytest.raises(HTTPException) as excinfo:
        verify_token(tampered_token, jwt_settings.JWT_SECRET_KEY, jwt_settings.ALGORITHM, HTTPException(status_code=401, detail="Could not validate credentials"))
    assert excinfo.value.status_code == 401
    assert excinfo.value.detail == "Could not validate credentials"

def test_verify_token_no_sub(jwt_settings):
    data = {"some_other_key": "testuser"}
    token = create_access_token(data, jwt_settings.JWT_SECRET_KEY, jwt_settings.ALGORITHM, timedelta(minutes=jwt_settings.ACCESS_TOKEN_EXPIRE_MINUTES))

    with pytest.raises(HTTPException) as excinfo:
        verify_token(token, jwt_settings.JWT_SECRET_KEY, jwt_settings.ALGORITHM, HTTPException(status_code=401, detail="Could not validate credentials"))
    assert excinfo.value.status_code == 401
    assert excinfo.value.detail == "Could not validate credentials"
