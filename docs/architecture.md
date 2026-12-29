# System Architecture

## Layered design

```
┌──────────────────────── Frontend (React) ─────────────────────────┐
│  pages → hooks → services → HTTP                                   │
│  components (dumb, reusable) render state                          │
└────────────────────────────────┬──────────────────────────────────┘
                                  │  JSON over HTTP (axios)
┌────────────────────────────────▼──────────────────────────────────┐
│                         Backend (FastAPI)                           │
│  api/endpoints  →  services  →  providers (adapters)  →  LLM APIs    │
│                         │                                           │
│                      repositories / models (SQLAlchemy)            │
└────────────────────────────────┬──────────────────────────────────┘
                                  │
                           PostgreSQL (catalog + experiments)
```

**Rule:** each layer only talks to the one below it. Endpoints stay thin; business logic lives in services; all provider-specific code is isolated in adapters; all DB access goes through models/sessions.

## Backend structure

```
backend/app/
├─ api/v1/
│  ├─ router.py                aggregates all v1 routers
│  └─ endpoints/               health, models, providers, playground (thin)
├─ core/config.py              typed settings (pydantic-settings, reads .env)
├─ schemas/                    Pydantic request/response (catalog, generation)
├─ services/                   catalog_service, generation_service, capabilities
├─ providers/                  base (BaseProvider) + gemini + registry
├─ models/                     SQLAlchemy ORM (provider, model, session, experiment)
├─ db/                         base (DeclarativeBase), session (engine), seed
└─ main.py                     app factory + CORS + router mount
```

## Provider abstraction (the flexible core)

```
services ──> BaseProvider (interface) <── GeminiProvider
                                       <── OpenAIProvider   (future)
                                       <── AnthropicProvider (future)
             registry: { provider.key -> adapter instance }
```

- `BaseProvider.generate(...)` returns a normalized `ProviderResult` (text, input/output tokens, latency).
- The service calls `get_adapter(provider.key)` and never touches provider-specific shapes.
- **Adding a provider** = one new adapter file + one registry line. **Adding a model** to an existing provider = just a DB row.

See [llm-api-integration](./llm-api-integration.md) for the Gemini adapter specifics.

## The catalog drives everything (dynamic)

Capability rules live on the **provider** row (shared by all its models); per-model specifics (`model_key`, token limit) live on the **model** row. `GET /models` returns the resolved catalog, and the frontend renders provider→model dropdowns and parameter controls entirely from it. See [database-design](./database-design.md).

## Request flow: a generation

1. UI sends `POST /playground/generate` with `{ model, prompts, params }`.
2. `generation_service` loads the model + provider from the DB.
3. It **re-validates** the request against the model's capabilities (never trust the client).
4. It resolves the adapter via the registry and calls `adapter.generate(...)`.
5. The adapter calls the provider, measures latency, extracts token usage.
6. A normalized `GenerateResponse` goes back to the UI.

## Frontend structure

```
frontend/src/
├─ services/      apiClient (axios), catalogApi, playgroundApi   (all I/O)
├─ types/         api.ts (mirrors backend contracts)
├─ hooks/         useCatalog, useGenerate, useTheme              (logic/state)
├─ components/    common/ (primitives) + feature folders         (presentation)
├─ pages/         PlaygroundPage (thin orchestrator)
├─ layouts/ router/ constants/ utils/
```

Separation: **services** do I/O, **hooks** hold logic/state, **components** are dumb and reusable, **pages** compose.
