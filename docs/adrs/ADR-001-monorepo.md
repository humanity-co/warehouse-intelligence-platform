# ADR-001: Monorepo Structure for Warehouse Intelligence Platform

## Status
Accepted

## Context
The platform consists of 8 AI engines, a FastAPI backend, a Next.js frontend, and various infrastructure/simulation layers.

## Decision
We will use a **Monorepo** structure. 

## Rationale
- **Atomic Commits**: Changes spanning multiple engines (e.g., a schema change) can be committed together.
- **Shared Code**: Centralizes `shared/` logic for Kafka schemas, Pydantic models, and utility functions.
- **Simplified CI/CD**: One pipeline can orchestrate the build and deployment of all services.
- **Development Efficiency**: Easier for a small team (or an AI architect) to manage cross-component dependencies.

## Consequences
- Requires careful dependency management to avoid "monolith-style" coupling.
- CI pipelines must be optimized to only build/test changed sub-projects.
