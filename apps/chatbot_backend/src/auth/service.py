import httpx
from fastapi import HTTPException, status

from ..settings import settings
from .models import BetterAuthUser


class BetterAuthService:
    def __init__(self):
        self.client_id = settings.BETTER_AUTH_CLIENT_ID
        self.client_secret = settings.BETTER_AUTH_CLIENT_SECRET
        self.base_url = "https://www.better-auth.com/api/v1"  # Assuming this is the base URL

    async def _make_request(self, method: str, endpoint: str, **kwargs):
        async with httpx.AsyncClient() as client:
            try:
                response = await client.request(
                    method, f"{self.base_url}{endpoint}", **kwargs
                )
                response.raise_for_status()  # Raise an exception for HTTP errors
                return response.json()
            except httpx.HTTPStatusError as e:
                raise HTTPException(
                    status_code=e.response.status_code,
                    detail=f"Better-Auth service error: {e.response.text}",
                )
            except httpx.RequestError as e:
                raise HTTPException(
                    status_code=status.HTTP_503_SERVICE_UNAVAILABLE,
                    detail=f"Could not connect to Better-Auth service: {e}",
                )

    async def signup(self, email: str, password: str) -> BetterAuthUser:
        payload = {
            "client_id": self.client_id,
            "client_secret": self.client_secret,
            "email": email,
            "password": password,
        }
        response_data = await self._make_request(
            "POST", "/signup", json=payload
        )
        return BetterAuthUser(**response_data)

    async def signin(self, email: str, password: str) -> BetterAuthUser:
        payload = {
            "client_id": self.client_id,
            "client_secret": self.client_secret,
            "email": email,
            "password": password,
        }
        response_data = await self._make_request(
            "POST", "/signin", json=payload
        )
        return BetterAuthUser(**response_data)

    async def validate_token(self, token: str):
        # This endpoint might vary depending on better-auth's API
        # Assuming a /validate_token endpoint that takes a token and returns user info
        payload = {"token": token, "client_id": self.client_id, "client_secret": self.client_secret}
        response_data = await self._make_request("POST", "/validate_token", json=payload)
        return BetterAuthUser(**response_data) # Returns BetterAuthUser if valid

    async def invalidate_token(self, token: str):
        # Assuming a /logout or /invalidate_token endpoint for server-side invalidation
        payload = {"token": token, "client_id": self.client_id, "client_secret": self.client_secret}
        await self._make_request("POST", "/logout", json=payload)
        return {"message": "Token invalidated"}

better_auth_service = BetterAuthService()