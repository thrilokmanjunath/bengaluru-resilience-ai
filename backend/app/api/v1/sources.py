from fastapi import APIRouter
from datetime import datetime, timedelta

router = APIRouter()

@router.get("/sources")
def get_sources():
    now = datetime.utcnow()
    return {
        "status": "DEMO MODE",
        "sources": [
            {
                "id": "SRC-01",
                "name": "Open-Meteo API",
                "type": "Weather & Rainfall",
                "status": "Healthy",
                "last_updated": (now - timedelta(minutes=2)).isoformat(),
                "refresh_interval": "5m",
                "license": "Non-Commercial",
                "coverage": "Bengaluru Urban (10km grid)"
            },
            {
                "id": "SRC-02",
                "name": "Traffic Telemetry",
                "type": "Mobility",
                "status": "Healthy",
                "last_updated": (now - timedelta(seconds=45)).isoformat(),
                "refresh_interval": "1m",
                "license": "Proprietary",
                "coverage": "Major Corridors"
            },
            {
                "id": "SRC-03",
                "name": "KSNDMC Sensor Network",
                "type": "Infrastructure",
                "status": "Degraded",
                "last_updated": (now - timedelta(hours=2)).isoformat(),
                "refresh_interval": "15m",
                "license": "Gov/Public",
                "coverage": "85 Wards"
            }
        ]
    }
