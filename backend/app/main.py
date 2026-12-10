
from fastapi import FastAPI, HTTPException
from sqlalchemy import text

from app.core.config import settings
from app.database.connection import engine

app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0",
)


@app.get("/")
def root():
    return {
        "message": "CXR-AI Backend is running"
    }


@app.get("/db-test")
def database_test():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "database": "connected"
        }

    except Exception:
        raise HTTPException(
            status_code=503,
            detail="Database connection failed"
        )


@app.get(f"{settings.API_V1_PREFIX}/health")
def health_check():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "status": "healthy",
            "database": "connected"
        }

    except Exception:
        raise HTTPException(
            status_code=503,
            detail={
                "status": "unhealthy",
                "database": "disconnected"
            }
        )
