from fastapi import APIRouter
from datetime import datetime, timedelta

router = APIRouter()

@router.get("/alerts")
def get_active_alerts():
    now = datetime.utcnow()
    return {
        "status": "DEMO MODE",
        "timestamp": now.isoformat(),
        "alerts": [
            {
                "id": "ALT-001",
                "severity": "CRITICAL",
                "risk_type": "flood",
                "location": "Koramangala Valley",
                "timestamp": (now - timedelta(minutes=4)).isoformat(),
                "explanation": "Drainage capacity exceeded by 18mm/hr rainfall.",
                "source": "LSTM Ensemble",
                "confidence": 0.89,
                "recommended_action": "Issue municipal advisory for low-lying areas."
            },
            {
                "id": "ALT-002",
                "severity": "HIGH",
                "risk_type": "traffic",
                "location": "Outer Ring Road (Bellandur)",
                "timestamp": (now - timedelta(minutes=12)).isoformat(),
                "explanation": "Average speed dropped below 5km/h due to waterlogging at RMZ Ecospace junction.",
                "source": "Traffic API + Vision Models",
                "confidence": 0.94,
                "recommended_action": "Divert heavy vehicles to alternative corridors."
            },
            {
                "id": "ALT-003",
                "severity": "WATCH",
                "risk_type": "aqi",
                "location": "Peenya Industrial Area",
                "timestamp": (now - timedelta(hours=1)).isoformat(),
                "explanation": "PM2.5 levels rising consistently above 150 AQI.",
                "source": "Sensor Network Node-42",
                "confidence": 0.99,
                "recommended_action": "Monitor for next 2 hours before issuing advisory."
            }
        ]
    }
