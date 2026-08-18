from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime

app = FastAPI(title="BengaluruResilience AI", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {"status": "ok", "timestamp": datetime.utcnow().isoformat()}

@app.get("/api/v1/meta")
def get_meta():
    return {
        "model_name": "LSTM",
        "model_version": "v1.0",
        "data_source": "Open-Meteo"
    }

@app.get("/api/v1/predictions/latest")
def get_latest_prediction():
    # Return a mocked deterministic prediction for DEMO_MODE/prototype
    return {
        "prediction_id": "pred-001",
        "generated_at": datetime.utcnow().isoformat(),
        "valid_from": datetime.utcnow().isoformat(),
        "valid_to": datetime.utcnow().isoformat(),
        "location": "Bengaluru",
        "latitude": 12.9716,
        "longitude": 77.5946,
        "model_name": "LSTM",
        "model_version": "v1.0",
        "data_source": "Open-Meteo",
        "data_timestamp": datetime.utcnow().isoformat(),
        "horizon": 24,
        "probability": 0.35,
        "risk_level": "NORMAL",
        "predicted_precipitation": 12.5,
        "units": "mm",
        "warning": "This is a research/educational prototype and not an official emergency-warning system."
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
