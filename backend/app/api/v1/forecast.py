from fastapi import APIRouter
from datetime import datetime, timedelta

router = APIRouter()

@router.get("/forecast")
def get_forecast(location: str = "Bengaluru"):
    now = datetime.utcnow()
    # Generate deterministic 24h forecast
    timeseries = []
    for i in range(24):
        t = now + timedelta(hours=i)
        # Synthetic curve logic
        precip = max(0, 15 * (1 - abs(i - 6) / 6)) if i < 12 else 0
        risk_score = min(100, 20 + precip * 3 + (10 if i == 6 else 0))
        timeseries.append({
            "timestamp": t.isoformat(),
            "offset_hours": i,
            "precipitation_mm": round(precip, 2),
            "risk_score": round(risk_score, 1),
            "confidence": round(max(0.4, 0.95 - (i * 0.02)), 2)
        })

    return {
        "status": "DEMO MODE",
        "location": location,
        "generated_at": now.isoformat(),
        "trajectory": timeseries,
        "summary": "Heavy precipitation expected in the next 6 hours, peaking at +6h. Flood risk correlates strongly."
    }
