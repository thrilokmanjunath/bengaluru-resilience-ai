# BLR Resilience AI

> **See Bengaluru before Bengaluru feels it.**

A real-time urban resilience intelligence platform for detecting, understanding, and forecasting resilience risks across Bengaluru.

## 🌍 Platform Overview
This system serves as an operational intelligence command center for urban resilience. It is capable of simulating data ingestion, transforming it into meaningful resilience indicators, detecting emerging risks (flood, traffic, AQI), visualizing them geographically, and providing explainable AI-driven insights.

## 🏗️ Architecture
The platform is built using a modern decoupled architecture:
1. **Frontend:** Next.js (App Router), Tailwind CSS v4, React-Map-GL (MapLibre), Recharts, Lucide Icons. Features a "Dark Intelligence Mode" theme.
2. **Backend:** FastAPI offering modular endpoints (`/risk`, `/alerts`, `/forecast`, `/insights`, `/sources`).
3. **Data/ML Pipeline:** (Demo Mode) The current prototype uses deterministic synthetic data to simulate real-time operations, enabling seamless demonstrations without requiring live external API keys.

## 🚀 Getting Started

### Local Development (Frontend)
```bash
cd frontend
npm install
npm run dev
```
Access the command center at `http://localhost:3000`.

### Local Development (Backend)
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```
API runs on `http://localhost:8000`.

### Docker Deployment
```bash
docker-compose up --build
```

## 📊 Methodology
The core of the Resilience AI platform is a unified risk engine that produces localized risk scores for various urban threats. Every risk output contains an explicit confidence interval.

## 📝 License
MIT License
