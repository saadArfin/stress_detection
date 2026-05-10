from functools import lru_cache
from pathlib import Path

from pydantic import Field
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    artifacts_dir: Path = Field(default=Path(__file__).resolve().parents[1] / "artifacts")
    frontend_origin: str = "http://localhost:3000"

    model_config = SettingsConfigDict(env_prefix="STRESS_")


@lru_cache
def get_settings() -> Settings:
    return Settings()
