import uvicorn
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import os

from backend.database.db import init_db
from backend.api.endpoints import router, load_or_train_engine

app = FastAPI(
    title="Quantum-Assisted Financial Fraud Detection System",
    description="Hybrid Quantum-Classical AI Architecture MVP for Real-Time Threat Analysis",
    version="1.0.0"
)

# Configure CORS for local frontend React application
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # In development, allow all origins
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register API Router
app.include_router(router, prefix="/api")

@app.on_event("startup")
def startup_event():
    """
    Executes upon FastAPI server startup.
    Initializes SQL tables and warms up the Hybrid AI engines.
    """
    print("FastAPI cybersecurity server starting up...")
    
    # 1. Initialize SQLite Database
    init_db()
    
    # 2. Warm up/train model
    load_or_train_engine()
    
    print("FastAPI Server completely warmed up and operational!")


@app.get("/")
def read_root():
    return {
        "status": "Online",
        "system_name": "Quantum-Assisted Financial Fraud Detection System",
        "engine_architecture": "Hybrid Classical-Quantum Kernel (ZZFeatureMap + XGBoost + Isolation Forest)"
    }


if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
