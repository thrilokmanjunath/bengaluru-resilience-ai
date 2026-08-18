# ADR 0001: Use FastAPI for Backend Service

## Status
Accepted

## Context
We need a robust, performant backend framework to serve API requests to the frontend, manage business logic, and potentially interface with ML inference endpoints. The backend needs to handle high concurrency during flood events and integrate seamlessly with our Python-based ML and Data subsystems.

## Decision
We will use **FastAPI** (Python) as our primary backend framework.

## Consequences
### Positive
- **High Performance**: FastAPI is built on Starlette and Pydantic, offering asynchronous support and high performance comparable to Node.js and Go.
- **Language Consistency**: Our Data and ML subsystems will heavily rely on Python. Using Python for the backend reduces context switching and allows for easier sharing of data models (e.g., Pydantic schemas) and libraries.
- **Developer Experience**: Automatic interactive API documentation (Swagger UI / ReDoc) out of the box speeds up frontend-backend integration.
- **Type Safety**: Pydantic provides robust validation and serialization.

### Negative
- Python's Global Interpreter Lock (GIL) can be a bottleneck for CPU-bound tasks in the backend, though async I/O handles network-bound tasks well. We will need to offload heavy computations to background workers (e.g., Celery) or the ML subsystem.
