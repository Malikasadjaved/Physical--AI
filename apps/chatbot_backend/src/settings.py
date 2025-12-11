from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', extra='ignore')

    DATABASE_URL: str
    NEON_API_KEY: str
    OPENAI_API_KEY: str
    QDRANT_HOST: str
    QDRANT_API_KEY: str
    EMBEDDING_MODEL_NAME: str

    BETTER_AUTH_CLIENT_ID: str
    BETTER_AUTH_CLIENT_SECRET: str
    JWT_SECRET_KEY: str
    ALGORITHM: str
    ACCESS_TOKEN_EXPIRE_MINUTES: int
    REFRESH_TOKEN_EXPIRE_DAYS: int


settings = Settings()