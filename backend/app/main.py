from fastapi import FastAPI

from app.database.connection import engine

app = FastAPI()


@app.get("/")
def root():
    return {
        "message": "CXR-AI Backend is running"
    }


@app.get("/db-test")
def database_test():
    try:
        with engine.connect() as connection:
            return {
                "database": "connected"
            }
    except Exception as e:
        return {
            "database": "connection failed",
            "error": str(e)
        }