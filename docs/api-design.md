# API Design

Base path: `/api/v1`. All request/response bodies are JSON. Backend runs on **port 8000**.

## Endpoints

| Method | Path | Purpose | Status |
| --- | --- | --- | --- |
| GET | `/health` | Liveness check | ✅ |
| GET | `/models` | Catalog (providers + enabled models, resolved params) | ✅ |
| POST | `/playground/generate` | Generate a completion | ✅ |
| GET/POST | `/providers` | List / create providers | ✅ |
| GET/PATCH/DELETE | `/providers/{id}` | Read / update / delete provider | ✅ |
| POST | `/models` | Create model | ✅ |
| GET/PATCH/DELETE | `/models/{id}` | Read / update / delete model | ✅ |

> Note: `GET /models` returns the nested catalog for the UI; model CRUD uses `POST /models` and `/models/{id}`.

---

## `GET /health`

```json
{ "status": "ok" }
```

## `GET /models` — the catalog

Response:
```json
{
  "providers": [
    {
      "key": "gemini",
      "label": "Google Gemini",
      "supports_system_prompt": true,
      "models": [
        {
          "model_key": "gemini-3.5-flash",
          "label": "Gemini 3.5 Flash",
          "context_window": 1048576,
          "max_output_tokens_limit": 65536,
          "params": {
            "temperature": { "min": 0.0, "max": 2.0, "default": 0.7 },
            "top_p": { "supported": true, "min": 0.0, "max": 1.0, "default": 0.95 },
            "top_k": { "supported": true, "min": 1, "max": 100, "default": 40 }
          }
        }
      ]
    }
  ]
}
```
`params` is the **resolved** capability set (provider rules + any per-model override).

## `POST /playground/generate`

Request:
```json
{
  "model": "gemini-3.5-flash",
  "system_prompt": "You are concise.",
  "user_prompt": "What is Redis caching?",
  "temperature": 0.7,
  "max_output_tokens": 1024,
  "top_p": 0.95,
  "top_k": 40
}
```

**Validation** (server-side, against the model's capabilities):
- `user_prompt` required (non-empty). `system_prompt` optional (rejected if provider lacks support).
- `max_output_tokens` ∈ `[1, model.max_output_tokens_limit]`.
- `temperature`, `top_p`, `top_k` within the model's bounds; `top_p`/`top_k` rejected if unsupported.

Success `200`:
```json
{
  "text": "Redis caching is an in-memory data store...",
  "usage": { "input_tokens": 10, "output_tokens": 63 },
  "latency_ms": 2338,
  "model": "gemini-3.5-flash-lite",
  "provider": "gemini"
}
```

Errors:
| Status | When |
| --- | --- |
| `422` | Validation failed (bad param, unsupported option, empty prompt) |
| `404` | Model not found or disabled |
| `502` | Provider error (e.g. Gemini `503 UNAVAILABLE` relayed) |

## Provider / Model CRUD (admin)

`ProviderCreate`: `{ key, label, enabled?, supports_system_prompt?, params }` — `key` must match an implemented adapter (else `422`).
`ModelCreate`: `{ provider_id, model_key, label, context_window?, max_output_tokens_limit, enabled?, params_override? }`.
`PATCH` accepts partial updates. `DELETE` returns `204`. Duplicate `key`/`model_key` → `409`.

## Conventions

- Thin endpoints delegate to services.
- DB session injected via the `get_db` FastAPI dependency.
- CORS (dev): any `http://localhost:<port>` origin allowed.
