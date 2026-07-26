from fastapi import FastAPI
from backend.routes.predict import router as predict_router

app = FastAPI(
    title="CyberShield API",
    version="1.0.0",
    description="Graph Attention Network based Intrusion Detection System"
)

app.include_router(
    predict_router,
    tags=["Prediction"]
)


@app.get("/")
def home():

    return {
        "message": "Welcome to CyberShield API"
    }