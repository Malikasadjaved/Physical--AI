import pytest
from fastapi.testclient import TestClient
from unittest.mock import AsyncMock, patch

# Assuming main.py is structured correctly to be imported for testing
from apps.chatbot_backend.src.main import app
from apps.chatbot_backend.src.auth.service import BetterAuthService

# Initialize TestClient
client = TestClient(app)

@pytest.fixture(autouse=True)
def mock_better_auth_service():
    with patch('apps.chatbot_backend.src.auth.service.BetterAuthService', autospec=True) as mock_service:
        mock_service.return_value.signup = AsyncMock(return_value={
            "id": "betterauth-user-id",
            "email": "test@example.com"
        })
        mock_service.return_value.signin = AsyncMock(return_value={
            "id": "betterauth-user-id",
            "email": "test@example.com"
        })
        mock_service.return_value.validate_token = AsyncMock(return_value={
            "id": "betterauth-user-id",
            "email": "test@example.com"
        })
        mock_service.return_value.invalidate_token = AsyncMock(return_value=None)
        yield mock_service.return_value

def test_signup_success():
    response = client.post(
        "/auth/signup",
        json={
            "email": "test@example.com",
            "password": "password123"
        }
    )
    assert response.status_code == 200
    assert "access_token" in response.json()
    assert "refresh_token" in response.json()

def test_signup_invalid_data():
    response = client.post(
        "/auth/signup",
        json={
            "email": "invalid-email",
            "password": "short"
        }
    )
    assert response.status_code == 422 # Unprocessable Entity for Pydantic validation errors

def test_signin_success():
    # First, sign up the user (or mock a pre-existing user)
    client.post(
        "/auth/signup",
        json={
            "email": "test@example.com",
            "password": "password123"
        }
    )

    response = client.post(
        "/auth/signin",
        data={
            "username": "test@example.com",
            "password": "password123"
        }
    )
    assert response.status_code == 200
    assert "access_token" in response.json()
    assert "refresh_token" in response.json()

def test_signin_bad_credentials():
    response = client.post(
        "/auth/signin",
        data={
            "username": "wrong@example.com",
            "password": "wrongpassword"
        }
    )
    assert response.status_code == 401
    assert response.json() == {"detail": "Incorrect username or password"}

def test_refresh_token_success(mock_better_auth_service):
    # Mock the validate_token to return the same user_id as in JWT utilities
    mock_better_auth_service.validate_token.return_value = {"id": "betterauth-user-id", "email": "test@example.com"}

    # Assuming a valid refresh token exists (in a real scenario, this would come from a previous sign-in)
    # For this test, we'll manually create a refresh token, ensuring it's valid for mocking
    from apps.chatbot_backend.src.auth.jwt import create_refresh_token
    from apps.chatbot_backend.settings import settings as app_settings # Use actual app settings for token creation

    # IMPORTANT: Ensure the settings used here match the application's JWT_SECRET_KEY and ALGORITHM
    valid_refresh_token = create_refresh_token(
        data={"sub": "test@example.com"},
        secret_key=app_settings.JWT_SECRET_KEY,
        algorithm=app_settings.ALGORITHM,
        expires_delta=timedelta(days=app_settings.REFRESH_TOKEN_EXPIRE_DAYS)
    )

    response = client.post(
        "/auth/refresh",
        json={
            "refresh_token": valid_refresh_token
        }
    )
    assert response.status_code == 200
    assert "access_token" in response.json()
    assert "refresh_token" in response.json()

def test_refresh_token_invalid():
    response = client.post(
        "/auth/refresh",
        json={
            "refresh_token": "invalid_token"
        }
    )
    assert response.status_code == 401
    assert response.json() == {"detail": "Could not validate credentials"}

def test_logout_success(mock_better_auth_service):
    # Mock the validate_token to return the same user_id as in JWT utilities
    mock_better_auth_service.validate_token.return_value = {"id": "betterauth-user-id", "email": "test@example.com"}

    # Assuming a valid refresh token exists
    from apps.chatbot_backend.src.auth.jwt import create_refresh_token
    from apps.chatbot_backend.settings import settings as app_settings

    valid_refresh_token = create_refresh_token(
        data={"sub": "test@example.com"},
        secret_key=app_settings.JWT_SECRET_KEY,
        algorithm=app_settings.ALGORITHM,
        expires_delta=timedelta(days=app_settings.REFRESH_TOKEN_EXPIRE_DAYS)
    )

    response = client.post(
        "/auth/logout",
        json={
            "refresh_token": valid_refresh_token
        }
    )
    assert response.status_code == 204 # No Content

def test_logout_invalid_token():
    response = client.post(
        "/auth/logout",
        json={
            "refresh_token": "invalid_token"
        }
    )
    assert response.status_code == 401
    assert response.json() == {"detail": "Could not validate credentials"}

def test_protected_chatbot_endpoint_unauthenticated():
    response = client.post(
        "/chatbot/interact",
        json={
            "message": "Hello chatbot!"
        }
    )
    assert response.status_code == 401
    assert response.json() == {"detail": "Unauthorized: Not authenticated"}

def test_protected_chatbot_endpoint_authenticated(mock_better_auth_service):
    # Mock the validate_token to return the same user_id as in JWT utilities
    mock_better_auth_service.validate_token.return_value = {"id": "betterauth-user-id", "email": "test@example.com"}

    # Sign in to get an access token
    signin_response = client.post(
        "/auth/signin",
        data={
            "username": "test@example.com",
            "password": "password123"
        }
    )
    access_token = signin_response.json()["access_token"]

    response = client.post(
        "/chatbot/interact",
        json={
            "message": "Hello chatbot!"
        },
        headers={
            "Authorization": f"Bearer {access_token}"
        }
    )
    assert response.status_code == 200
    assert "response" in response.json()
    assert "conversationId" in response.json()
