# ADR 0002: Use Next.js for Frontend Application

## Status
Accepted

## Context
The project requires a responsive, accessible, and fast user interface that will be used by citizens, city planners, and administrators. The UI needs to handle complex interactive maps and real-time data updates. We also want good SEO for public-facing informational pages about city resilience.

## Decision
We will use **Next.js** (React framework) for the frontend application.

## Consequences
### Positive
- **SSR/SSG Support**: Next.js provides Server-Side Rendering (SSR) and Static Site Generation (SSG), which are critical for performance and SEO of public pages.
- **React Ecosystem**: Leverages the massive React ecosystem for mapping libraries (e.g., React Map GL, Leaflet) and UI component libraries.
- **Developer Velocity**: Next.js simplifies routing, API routes, and deployment (especially if using Vercel or modern containerized deployments).
- **Full-stack capabilities**: API routes in Next.js allow us to easily write middle-tier logic or backend-for-frontend (BFF) patterns if needed.

### Negative
- **Learning Curve**: If the team is only familiar with plain React, there is a slight learning curve to understand Next.js specific paradigms (App router, Server components).
- **Complexity**: Managing state between server components and client components can be complex.
