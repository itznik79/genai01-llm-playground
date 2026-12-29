# Learning & Development Roadmap

Two trackers are maintained separately: **Learning** (concepts understood) and **Development** (features built & tested). A feature being built does **not** mark its concept learned.

## Phase status

| Phase | Title | Status |
| --- | --- | --- |
| 0 | Project Foundation | ✅ Done |
| 1 | LLM Fundamentals + First API Call | ✅ Done |
| 2 | Gemini Integration with FastAPI | ✅ Done (built during Phase 1) |
| 3 | React Playground UI | ✅ Done |
| 4 | Model Parameters & Usage Analytics | 🟡 Partial (params + tokens + latency done; cost estimation pending) |
| 5 | Prompt Experiments & History | ⬜ Planned |
| 6 | Streaming | ⬜ Planned |
| 7 | Database & Persistence | 🟡 Partial (schema + migrations done; experiments not yet persisted) |
| 8 | Multiple Providers & Advanced Features | ⬜ Planned (abstraction ready; OpenAI/Anthropic adapters pending) |
| 9 | Testing, Security & Deployment | ⬜ Planned |

> Phases 2, 3, and parts of 4/7 were completed early because the Phase 1 build naturally produced a working full stack.

## Development progress

- ✅ FastAPI app + `/health`
- ✅ Postgres via Docker + Alembic migrations
- ✅ Catalog tables (`provider`, `model`) + Gemini seed
- ✅ Provider abstraction (`BaseProvider` → `GeminiProvider` → registry)
- ✅ `GET /models`, `POST /playground/generate`, provider/model CRUD
- ✅ React playground: dynamic controls, generate, copy/clear/regenerate, loading/error, metrics, light/dark theme
- ⬜ Persist experiments, history UI, streaming, cost estimation, more providers, tests

## Learning progress

| Concept | Status |
| --- | --- |
| AI / ML / Generative AI / LLMs | ✅ (see [llm-basics](./llm-basics.md)) |
| Prompts & message roles | ✅ |
| Tokens & context windows | ✅ |
| Model parameters (temperature, top-p/k, max tokens) | ✅ |
| LLM API integration (auth, request/response, errors) | ✅ |
| FastAPI routing, Pydantic, dependencies | ✅ |
| SQLAlchemy 2.x models, Alembic migrations | ✅ |
| Provider abstraction / adapter pattern | ✅ |
| React hooks, services layer, dynamic UI | ✅ |
| Streaming / SSE / async generators | ⬜ |
| Structured JSON output & schema validation | ⬜ |
| Retries, rate limiting, observability | ⬜ |
| Testing (pytest, RTL, mock providers) | ⬜ |

## Next: Phase 2 focus

Deepen the Gemini integration — robustness (timeouts, retries for the 503s seen in testing), structured error handling, and backend tests. See [llm-api-integration](./llm-api-integration.md) and [error-handling](./error-handling.md).
