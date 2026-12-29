# Testing Strategy

Status: **planned (Phase 9)**. The structure exists (`backend/tests/unit`, `backend/tests/integration`, `frontend/tests`); formal tests are not yet written. Verification so far has been manual + scripted (TestClient smoke checks, a real end-to-end Gemini generation through the browser).

## Backend (pytest)

- **Unit** — services and pure logic in isolation:
  - `capabilities.resolve_params` (provider + override merge).
  - `generation_service._validate` (bounds, unsupported params, empty prompt).
- **Integration** — endpoints via FastAPI `TestClient` against a test DB:
  - `GET /models` returns the seeded catalog.
  - `POST /generate` validation paths (`422`, `404`).
  - Provider/model CRUD happy + error paths (`409`, `422`).
- **Mock the provider** — never call the real Gemini API in tests. Register a fake adapter in the registry that returns a canned `ProviderResult`, so `/generate` is testable deterministically and for free.
- **Fixtures** (`conftest.py`) — a transactional test DB session (rolled back per test) and a `TestClient`.

## Frontend (React Testing Library)

- Reusable components render correctly (Button, Select, Slider, NumberInput).
- `ParameterControls` shows/hides controls based on model capabilities.
- Hooks (`useGenerate`) handle loading/error/success with a mocked API.
- `PlaygroundPage` flow: pick model → type prompt → generate → render response (API mocked).

## Principles

- Test behavior, not implementation.
- Mock all external I/O (LLM providers, network).
- Cover validation and error paths, not just the happy path.

## Interview questions

- How do you test code that calls an external paid API?
- What belongs in a unit test vs an integration test here?
- How would you make DB tests isolated and repeatable?
