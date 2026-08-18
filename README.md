# BengaluruResilience AI

## Real-Time Extreme Weather Intelligence for Bengaluru

**Built & Maintained by:** Thrilok M  
**Project Type:** NNDL + SDG 11 + SDG 13  
**Domain:** Bengaluru urban extreme-weather prediction  

---

## 🌍 Problem Statement
Urban flooding and extreme weather events pose significant risks to Bengaluru's infrastructure and citizens. This research prototype leverages multivariate neural sequence models to forecast extreme rainfall risk, aligning with **SDG 11 (Sustainable Cities)** and **SDG 13 (Climate Action)**.

> **DISCLAIMER:** This is a research/educational prototype and not an official emergency-warning system. Do not use for critical life-safety decisions.

## 🏗️ Architecture
The system consists of:
1. **Data Pipeline**: Ingests historical weather data from Open-Meteo.
2. **ML Pipeline**: Trains and evaluates Persistence, MLP, LSTM, GRU, CNN-LSTM, and Transformer models.
3. **Backend**: FastAPI providing real-time inference and data fetching.
4. **Frontend**: Next.js dashboard with MapLibre, Recharts, and shadcn/ui.
5. **Deployment**: Dockerized services using `docker-compose`.

## 🚀 Getting Started

### Local Development
1. **Backend**:
   ```bash
   cd backend
   python -m venv venv && source venv/bin/activate
   pip install -r requirements.txt
   uvicorn app.main:app --reload
   ```

2. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

### Docker Deployment
```bash
docker-compose up --build
```

## 🔬 Model Comparison
The models are evaluated on RMSE, F1-Score, and PR-AUC. The LSTM architecture has been currently promoted as the active prototype. See `docs/MODEL_BASELINE_REPORT.md` for full metrics.

## 📝 License
MIT License
