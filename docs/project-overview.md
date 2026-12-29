# Project Overview

## What this is

**LLM Playground** is a developer-oriented playground for experimenting with Large Language Models — selecting models, crafting prompts, tuning parameters, and inspecting token usage and latency. It is intentionally **not just a chatbot**: each generation is an independent, measurable experiment.

It is also a progressive **learning project** for Generative AI, built one phase at a time (see [learning-roadmap.md](./learning-roadmap.md)).

## Tech stack

| Layer | Technology |
| --- | --- |
| Frontend | React 19, TypeScript, Vite, Tailwind CSS v4, React Router, Axios |
| Backend | Python 3.14, FastAPI, Pydantic v2, SQLAlchemy 2.x, Alembic |
| Database | PostgreSQL 17 (Docker) |
| GenAI | Google Gemini (first provider), via `google-genai` SDK |
| Tooling | Docker Compose, Pytest, Git |

Architecture is provider-agnostic — OpenAI, Anthropic, and others plug in behind one interface (see [architecture.md](./architecture.md)).

## High-level architecture

```
React (Vite)  ──HTTP/JSON──>  FastAPI  ──adapter──>  Gemini / OpenAI / Anthropic
     │                           │
     │                           └──> PostgreSQL (catalog of providers/models, experiments)
     └── reads catalog from GET /models, renders dynamic controls
```

The **catalog** (which providers/models exist and what they support) lives in the database and drives the entire UI dynamically — add a model as data, and the UI adapts with no code change.

## Current status

- ✅ **Phase 0** — Project foundation (structure, FastAPI, Postgres, Docker, docs)
- ✅ **Phase 1** — Core Playground: dynamic catalog, Gemini provider, generate endpoint, full React UI (verified end-to-end with a real Gemini call)
- ⬜ **Phase 2+** — see [learning-roadmap.md](./learning-roadmap.md)

## Run locally

```bash
# 1. Database
docker compose up -d db

# 2. Backend (from backend/)
cd backend
python3 -m venv .venv && source .venv/bin/activate
pip install -r requirements.txt
alembic upgrade head          # create tables
python -m app.db.seed         # seed Gemini provider + models
# set GEMINI_API_KEY in backend/.env
uvicorn app.main:app --reload --port 8000

# 3. Frontend (from frontend/)
cd frontend
npm install
npm run dev                   # http://localhost:5173
```

> Note: the backend runs on port **8000** (not 6000 — Chrome blocks 6000 as an unsafe port).

## Documentation map

- Learning: [llm-basics](./llm-basics.md), [prompt-engineering](./prompt-engineering.md), [model-parameters](./model-parameters.md), [tokenization-and-context](./tokenization-and-context.md), [llm-api-integration](./llm-api-integration.md), [streaming](./streaming.md)
- Engineering: [architecture](./architecture.md), [api-design](./api-design.md), [database-design](./database-design.md), [error-handling](./error-handling.md), [testing-strategy](./testing-strategy.md), [security](./security.md), [deployment](./deployment.md)
- Project: [learning-roadmap](./learning-roadmap.md), [feature-specification](./feature-specification.md), [prompt-experiments](./prompt-experiments.md), [interview-questions](./interview-questions.md)
