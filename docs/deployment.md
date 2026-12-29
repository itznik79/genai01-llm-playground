# Deployment

## Local development (current)

```bash
# Database (Docker)
docker compose up -d db          # Postgres 17 on host port 5455

# Backend (from backend/)
source .venv/bin/activate
alembic upgrade head
python -m app.db.seed
uvicorn app.main:app --reload --port 8000

# Frontend (from frontend/)
npm run dev                      # Vite on 5173 (or next free port)
```

### Ports

| Service | Port | Note |
| --- | --- | --- |
| Postgres | 5455 → 5432 | host → container |
| Backend | 8000 | not 6000 (Chrome unsafe port) |
| Frontend | 5173+ | Vite picks next free |

### Environment

- `backend/.env` — `DATABASE_URL`, `GEMINI_API_KEY` (gitignored; template in `.env.example`).
- `frontend/.env` — `VITE_API_BASE_URL=http://localhost:8000/api/v1`.

## `docker-compose.yml`

Currently defines the `db` service (Postgres 17) with a named volume `pgdata` and a healthcheck. Backend/frontend run on the host during dev.

## Planned production path (Phase 9)

1. **Containerize** backend (Dockerfile: install deps, run `uvicorn`/`gunicorn`) and frontend (build static assets, serve via nginx or a static host).
2. **Compose/orchestrate** backend + frontend + Postgres; run `alembic upgrade head` on deploy.
3. **Config** via environment variables / secrets manager (not committed `.env`).
4. **Harden**: HTTPS, restricted CORS, rate limiting, structured logging (see [security](./security.md)).
5. **Hosting options**: a container host (Fly.io/Render/Railway) or a VM; managed Postgres.

## Build commands

```bash
# Frontend production build
cd frontend && npm run build     # outputs dist/

# Backend (prod server, example)
uvicorn app.main:app --host 0.0.0.0 --port 8000 --workers 2
```

## Interview questions

- What has to run on deploy for the DB schema to be correct? (`alembic upgrade head`)
- Why serve the frontend as static assets separate from the API?
- How would you manage secrets in production vs local dev?
