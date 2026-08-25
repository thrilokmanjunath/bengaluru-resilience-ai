from fastapi import APIRouter
from datetime import datetime

router = APIRouter()

@router.get("/predictions/latest")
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

@router.get("/risk/summary")
def get_risk_summary():
    return {
        "status": "DEMO MODE",
        "overall_risk": "Moderate",
        "description": "Localized waterlogging possible in low-lying areas."
    }
