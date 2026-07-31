from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from backend.routes.predict import router as predict_router

app = FastAPI(
    title="CyberShield API",
    version="1.0.0",
    description="Graph Attention Network based Intrusion Detection System"
)

# Allow requests from the React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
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