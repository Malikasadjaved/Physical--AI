from pydantic_settings import BaseSettings, SettingsConfigDict
from typing import Optional


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', extra='ignore')

    DATABASE_URL: str = ""
    NEON_API_KEY: str = ""
    OPENAI_API_KEY: str = ""
    QDRANT_HOST: str = ""
    QDRANT_API_KEY: str = ""
    EMBEDDING_MODEL_NAME: str = "text-embedding-ada-002"

    BETTER_AUTH_CLIENT_ID: str = ""
    BETTER_AUTH_CLIENT_SECRET: str = ""

    # SSO Server secret for validating tokens from betterauth-sso
    # This should match BETTER_AUTH_SECRET in the SSO server
    SSO_JWT_SECRET: str = "fallback-secret-for-development"

    # Local JWT settings (for internal token generation if needed)
    JWT_SECRET_KEY: str = "local-jwt-secret"
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    # SSO Server URL for token validation
    SSO_SERVER_URL: str = "https://betterauth-28mqhj279-asad-javeds-projects-b72c68a7.vercel.app"


settings = Settings()