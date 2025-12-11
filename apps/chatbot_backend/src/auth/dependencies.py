from fastapi import Depends, HTTPException, status
from fastapi.security import OAuth2PasswordBearer

from .jwt import verify_token
from .models import UserInDB


oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/signin") # points to your signin endpoint


async def get_current_user(token: str = Depends(oauth2_scheme)) -> UserInDB:
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )
    user_id = verify_token(token, credentials_exception)
    # In a real application, you would fetch the user from a database here
    # using the user_id. For now, we'll return a mock UserInDB.
    # This assumes `betterAuthId` is what verify_token returns as user_id
    user = UserInDB(email="mockuser@example.com", betterAuthId=user_id) # Mock user
    return user


async def get_current_active_user(current_user: UserInDB = Depends(get_current_user)) -> UserInDB:
    # Add any checks for active status if needed
    return current_user