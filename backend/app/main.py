from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime

from app.api.v1 import risk, alerts, forecast, insights, sources

app = FastAPI(
    title="Bengaluru Resilience AI Command Center",
    version="1.0.0",
    description="Real-time urban resilience intelligence platform (Demo Mode)"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(risk.router, prefix="/api/v1")
app.include_router(alerts.router, prefix="/api/v1")
app.include_router(forecast.router, prefix="/api/v1")
app.include_router(insights.router, prefix="/api/v1")
app.include_router(sources.router, prefix="/api/v1")

@app.get("/api/v1/health")
def health_check():
    return {
        "status": "ok", 
        "mode": "DEMO_MODE",
        "timestamp": datetime.utcnow().isoformat()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
