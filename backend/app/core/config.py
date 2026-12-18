"""Application settings loaded from environment variables."""

from functools import lru_cache
from typing import Annotated

from pydantic import field_validator
from pydantic_settings import BaseSettings, NoDecode, SettingsConfigDict


class Settings(BaseSettings):
    """Central configuration for the Stark Intelligence backend."""

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    APP_NAME: str = "Stark Intelligence"
    ENVIRONMENT: str = "development"
    LOG_LEVEL: str = "INFO"

    # Comma-separated string or JSON list of allowed frontend origins
    CORS_ORIGINS: Annotated[list[str], NoDecode] = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ]

    # AWS configuration (prefer IAM roles or AWS CLI profiles over static keys)
    AWS_REGION: str = "ap-south-1"
    AWS_PROFILE: str = ""
    AWS_S3_BUCKET: str = ""
    BEDROCK_MODEL_ID: str = ""
    BEDROCK_EMBEDDING_MODEL_ID: str = ""
    DYNAMODB_TABLE_NAME: str = "stark-cases"

    # Local vector store
    CHROMA_PERSIST_DIRECTORY: str = "./chroma_db"

    @field_validator("CORS_ORIGINS", mode="before")
    @classmethod
    def parse_cors_origins(cls, value: str | list[str]) -> list[str]:
        """Parse comma-separated CORS origins from environment variables."""
        if isinstance(value, str):
            return [origin.strip() for origin in value.split(",") if origin.strip()]
        return value


@lru_cache
def get_settings() -> Settings:
    """Return a cached Settings instance."""
    return Settings()
