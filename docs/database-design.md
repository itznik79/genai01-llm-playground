# Database Design

PostgreSQL 17 (Docker). ORM: SQLAlchemy 2.x (typed `Mapped` style). Migrations: Alembic.

## Tables

### Catalog (the live, editable registry)

**`provider`** — capability *rules* shared by all of a provider's models.

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT PK | |
| key | VARCHAR(50) UNIQUE | must match a code adapter (`gemini`, …) |
| label | VARCHAR(100) | UI name |
| enabled | BOOL | |
| supports_system_prompt | BOOL | |
| params | JSONB | `{ temperature:{min,max,default}, top_p:{supported,…}, top_k:{…} }` |
| created_at | TIMESTAMPTZ | `default now()` |

**`model`** — per-model specifics; inherits provider params.

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT PK | |
| provider_id | BIGINT FK → provider(id) | `ON DELETE CASCADE` |
| model_key | VARCHAR(100) UNIQUE | **exact** API identifier sent to the provider |
| label | VARCHAR(100) | UI name |
| context_window | INT NULL | |
| max_output_tokens_limit | INT | |
| enabled | BOOL | |
| params_override | JSONB NULL | rare per-model overrides |
| created_at | TIMESTAMPTZ | |

Index: `ix_model_provider_id`. **Effective capabilities = `provider.params` merged with `model.params_override`** (`services/capabilities.resolve_params`).

### Experiments (history — currently defined, not yet written to)

**`playground_session`** — a named workspace grouping runs.

| id BIGINT PK · title · created_at · updated_at |

**`playground_experiment`** — one independent generation + its result/metrics.

| Column | Type | Notes |
| --- | --- | --- |
| id | BIGINT PK | |
| session_id | BIGINT FK → playground_session(id) NULL | `ON DELETE CASCADE` |
| provider, model | VARCHAR | **string snapshots** (not FKs) |
| system_prompt, user_prompt | TEXT | |
| temperature, top_p | FLOAT | top_p nullable |
| max_output_tokens, top_k | INT | top_k nullable |
| response | TEXT NULL | |
| input_tokens, output_tokens, latency_ms | INT NULL | |
| estimated_cost | NUMERIC(12,6) NULL | money → never float |
| created_at | TIMESTAMPTZ | |

Constraints: `CHECK provider IN ('gemini','openai','anthropic')`, `CHECK max_output_tokens > 0`. Indexes on `session_id` and `created_at`.

## Key design decisions

- **Catalog in the DB (not code)** — so providers/models are editable at runtime via admin CRUD. Chosen over config-as-code for flexibility + learning value.
- **Capabilities on the provider, inherited by models** — avoids repeating param rules on every model; adding a model is ~3 fields.
- **Experiments store `provider`/`model` as strings** — an experiment is a historical record (like an invoice); it must stay accurate even if the catalog later changes. This is intentional denormalization, separate from the live catalog.
- **Pricing is not in the DB logic** — cost config stays editable data (rule: don't hardcode pricing).
- Table names are **singular** by project choice.

## Migrations

```bash
alembic revision --autogenerate -m "message"   # generate from models
alembic upgrade head                             # apply
python -m app.db.seed                            # seed Gemini provider + models (idempotent)
```

`migrations/env.py` imports `app.models` and uses `Base.metadata` so autogenerate stays in sync; the DB URL is injected from `settings`.
