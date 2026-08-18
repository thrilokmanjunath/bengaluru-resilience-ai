# Bengaluru Resilience AI - System Architecture

## Overview
Bengaluru Resilience AI is a system designed to predict, monitor, and mitigate urban flooding and waterlogging in Bengaluru. The architecture is modular and decoupled, consisting of four primary subsystems:
1. **Data Pipeline**: Ingestion, cleaning, and storage of meteorological, topographical, and civic data.
2. **Machine Learning (ML)**: Model training, evaluation, and inference for flood prediction.
3. **Backend API**: Serves predictions, handles business logic, and manages data access.
4. **Frontend**: User interface for city planners, citizens, and administrators.

## High-Level Architecture Diagram
```mermaid
graph TD
    Data[Data Sources: Weather, Sensors, BBMP] --> DataPipeline[Data Pipeline]
    DataPipeline --> DB[(PostgreSQL + PostGIS)]
    DataPipeline --> ObjectStore[(Object Storage / S3)]
    
    DB --> ML[ML Training & Inference]
    ObjectStore --> ML
    ML --> ModelRegistry[(Model Registry)]
    ML --> DB
    
    DB --> Backend[FastAPI Backend]
    ML --> Backend
    
    Backend --> Frontend[Next.js Frontend]
```

## Subsystem Interface Contracts

### 1. Data & ML Interface
The Data pipeline provides cleaned and structured data for the ML subsystem.
- **Data Source**: PostgreSQL with PostGIS extensions for spatial data.
- **Contract**: 
  - `Features Table`: Standardized schema for weather features (rainfall, humidity, temperature), sensor readings (drainage levels), and terrain elevation data.
  - `Update Frequency`: Real-time ingestion (e.g., hourly updates for weather) stored in standardized formats.

### 2. ML & Backend Interface
The ML subsystem generates predictions that the Backend consumes and serves.
- **Contract**:
  - `Batch Inference`: The ML pipeline writes daily or hourly predictions (e.g., flood probability per ward or coordinate) to a dedicated `predictions` table in the PostgreSQL database. The Backend reads from this table.
  - `Online Inference (Optional)`: A dedicated microservice (or integrated into Backend) exposing a REST/gRPC endpoint for real-time inference requests.
    - **Request (Backend -> ML)**: `{ "lat": float, "lon": float, "rainfall_mm": float }`
    - **Response (ML -> Backend)**: `{ "flood_probability": float, "risk_level": string, "confidence": float }`

### 3. Backend & Frontend Interface
The Backend exposes a RESTful API (via FastAPI) for the Frontend (Next.js) to consume.
- **Contract**:
  - **Protocol**: HTTP/HTTPS (REST). WebSockets for real-time alerts.
  - **Data Format**: JSON.
  - **Endpoints**:
    - `GET /api/v1/predictions/map`: Returns GeoJSON of flood risk zones.
    - `GET /api/v1/alerts/active`: Returns a list of active flood alerts.
    - `POST /api/v1/reports/citizen`: Submit citizen reports of waterlogging.
  - **Authentication**: JWT-based authentication for administrative endpoints; public read-only endpoints for citizens.

## Key Technologies
- **Backend**: FastAPI (Python)
- **Frontend**: Next.js (React)
- **Database**: PostgreSQL (with PostGIS)
- **ML**: Python (Scikit-learn, PyTorch, etc.)
- **Data**: Python (Pandas, GeoPandas)
