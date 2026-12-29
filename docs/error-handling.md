# Error Handling

## Principles

- **Validate server-side; never trust the client.** The UI's bounds are convenience; the backend is the gate.
- **Normalize errors** into predictable shapes on both sides.
- **Fail with the right status code** and a clear message.

## Backend

| Situation | Status | Where |
| --- | --- | --- |
| Invalid/unsupported parameter, empty user prompt | `422` | `generation_service._validate` |
| Model not found / disabled, provider disabled | `404` | `generation_service.generate` |
| Provider call failed (e.g. Gemini `503`/`404`) | `502` | `generation_service` try/except, relays message |
| Duplicate provider key / model_key | `409` | `catalog_service` |
| Unknown provider key on create | `422` | `catalog_service.create_provider` |

FastAPI + Pydantic also return `422` automatically for malformed request bodies (wrong types, missing required fields).

### Observed real errors (during testing)

- **`503 UNAVAILABLE`** — Gemini "high demand". Transient → motivates **retry with backoff** (planned).
- **`404 NOT_FOUND`** — model no longer available to new keys. Fixed by updating the catalog data (no code change) — a payoff of the DB-driven design.

## Frontend

- All network errors are normalized by `toApiError()` into `{ status, message }`.
- Hooks (`useCatalog`, `useGenerate`) expose an `error` object; components render it via `ErrorBanner` with a **Retry** action.
- **Request cancellation:** `useGenerate` uses `AbortController`; aborted requests don't set error state (Stop button).
- Catalog load failure shows a full-panel error + Retry; generation failure shows the error in the response area while keeping the form intact.

## Planned improvements

- Retry transient `5xx`/`503` with exponential backoff (adapter or service level).
- Structured error payloads (error code + field) for richer UI handling.
- Timeout tuning per provider.

## Interview questions

- Why return `502` for a provider failure instead of `500`?
- Why re-validate on the server when the client already validates?
- How do you cancel an in-flight request in the browser, and why?
