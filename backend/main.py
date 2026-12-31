from fastapi import FastAPI
from calendar_module.routes import router as calendar_router

app = FastAPI(
    title="Edu Pulse Backend",
    description="Backend API for Edu Pulse Faculty Assistant",
    version="1.0.0"
)

app.include_router(
    calendar_router,
    prefix="/api/calendar",
    tags=["Calendar"]
)


@app.get("/")
def home():
    return {
        "message": "Welcome to Edu Pulse Backend!"
    }