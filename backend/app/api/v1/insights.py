from fastapi import APIRouter
from datetime import datetime

router = APIRouter()

@router.get("/insights")
def get_insights():
    return {
        "status": "DEMO MODE",
        "generated_at": datetime.utcnow().isoformat(),
        "insights": [
            {
                "id": "INS-101",
                "title": "Flood Risk is increasing across South Bengaluru",
                "evidence": [
                    {"metric": "Rainfall Intensity", "value": "18mm/hr", "score": 87, "trend": "up"},
                    {"metric": "Waterlogging Incidents", "value": "4 Active", "score": 78, "trend": "up"},
                    {"metric": "Historical Susceptibility", "value": "High", "score": 71, "trend": "flat"}
                ],
                "interpretation": "The current combination of rainfall intensity and historical flood susceptibility indicates elevated short-term flood risk in Koramangala and HSR Layout.",
                "data_sources": ["Open-Meteo", "BBMP Complaints", "Historical Incident DB"]
            },
            {
                "id": "INS-102",
                "title": "Traffic Anomaly detected at Silk Board Junction",
                "evidence": [
                    {"metric": "Velocity Drop", "value": "-65%", "score": 92, "trend": "down"},
                    {"metric": "Volume Accumulation", "value": "+400 vehicles", "score": 88, "trend": "up"}
                ],
                "interpretation": "Velocity drop deviates significantly from typical weekday patterns, likely exacerbated by surface water pooling reported nearby.",
                "data_sources": ["Traffic API", "Vision Cameras"]
            }
        ]
    }
