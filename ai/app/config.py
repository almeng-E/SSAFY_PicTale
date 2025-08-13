# app/config.py
from pydantic_settings import BaseSettings, SettingsConfigDict
from pathlib import Path

BASE_DIR = Path(__file__).resolve().parents[1]

class Settings(BaseSettings):
    DB_URL: str
    GMS_KEY: str

    # 이미지용(현행)
    GMS_GEMINI_MODEL: str = "gemini-2.0-flash-exp-image-generation"

    # ✅ 텍스트용(OpenAI Chat Completions 프록시)
    GMS_OPENAI_BASE: str = "https://gms.ssafy.io/gmsapi/api.openai.com/v1"
    GMS_TEXT_MODEL: str = "gpt-4o-mini"

    IMAGE_SAVE_DIR: str = str(BASE_DIR / "data" / "illustrations")
    IMAGE_BASE_URL: str = "http://localhost:8000/illustrations"
    SPRING_CALLBACK_URL: str | None = None
    BACKGROUND_DIR: str = r"C:\data\backgrounds"

    model_config = SettingsConfigDict(
        env_file=str(BASE_DIR / ".env"),
        env_file_encoding="utf-8",
    )

settings = Settings()
