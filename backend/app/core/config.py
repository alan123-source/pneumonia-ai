from pydantic_settings import BaseSettings,SettingsConfigDict


class Settings(BaseSettings):
    #Application
    APP_NAME: str = "CXR-AI"
    API_V1_PREFIX: str = "/api/v1"

    #Database
    DATABASE_URL: str = ""

    #Authentication
    SECRET_KEY:str = ""
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES:int = 30

    #CORS
    CORS_ORIGINS:list[str] = ["http://localhost:3000"]

    #File Storage
    STORAGE_DIR:str = "storage"
    MAX_UPLOAD_SIZE_MB: int =10

    model_config=SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        case_sensitive=True,
        extra="ignore",
    )

settings=Settings()