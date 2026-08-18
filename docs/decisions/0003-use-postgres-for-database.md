# ADR 0003: Use PostgreSQL with PostGIS for Primary Database

## Status
Accepted

## Context
Bengaluru Resilience AI deals heavily with spatial and geographical data (wards, topography, sensor locations, flooded areas). We need a relational database that can handle complex queries, transactional integrity, and spatial operations efficiently.

## Decision
We will use **PostgreSQL** extended with **PostGIS** as our primary relational database.

## Consequences
### Positive
- **Spatial Capabilities**: PostGIS is the industry standard for open-source geospatial databases, allowing us to perform complex geographical queries (e.g., finding all sensors within a 1km radius of a predicted flood zone).
- **Reliability and ACID Compliance**: PostgreSQL provides strong guarantees for data integrity, which is essential when handling civic data and citizen reports.
- **Ecosystem**: Excellent support in Python (SQLAlchemy, GeoAlchemy2, asyncpg) and standard BI tools.

### Negative
- **Scaling**: While PostgreSQL can scale vertically very well, horizontal scaling (sharding) for writes can be complex if we reach massive scale. However, for city-level data, a well-tuned single instance or primary-replica setup is usually more than sufficient.
- **Operational Overhead**: Managing a PostgreSQL database with PostGIS extensions requires specific expertise compared to managed NoSQL solutions.
