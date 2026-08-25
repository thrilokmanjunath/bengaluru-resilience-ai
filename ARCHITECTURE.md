# Architecture Overview: BLR Resilience AI

## System Design
The platform follows a standard three-tier architecture optimized for real-time telemetry and geospatial visualization.

### 1. Presentation Layer (Frontend)
- **Framework:** Next.js 15 (React 19)
- **Styling:** Tailwind CSS v4 (Dark Intelligence Mode theme)
- **Mapping:** MapLibre GL JS / `react-map-gl`
- **Charting:** Recharts
- **Icons:** Lucide React
- **Structure:**
  - `/app`: Contains all routing logic (Dashboard, Alerts, Forecast, Insights, Analytics, Sources, Methodology).
  - `/components/layout`: Sidebar and global layout wrappers.
  - `/components/map`: MapLibre integration components.

### 2. API Layer (Backend)
- **Framework:** FastAPI (Python)
- **Design:** Modular REST endpoints mapped in `app.main`.
- **Endpoints:**
  - `GET /api/v1/health`
  - `GET /api/v1/alerts`
  - `GET /api/v1/forecast`
  - `GET /api/v1/insights`
  - `GET /api/v1/sources`
- **Current State:** Operates in deterministic "Demo Mode" generating synthetic data to simulate live operations without requiring external API keys.

### 3. Data & ML Layer (Research Phase)
- **Ingestion:** `data_provider.py` connects to Open-Meteo for meteorological data.
- **Modeling:** Training scripts (`train_baseline.py`, `train_models.py`) support LSTM, GRU, and Transformer architectures.
- **Future Integration:** To be fully connected to the FastAPI layer for live inference.

## Deployment
Dockerized via `docker-compose.yml`, spinning up:
- Next.js Web Server (Port 3001)
- FastAPI Uvicorn Server (Port 8001)
- PostgreSQL Database
- Redis Cache
