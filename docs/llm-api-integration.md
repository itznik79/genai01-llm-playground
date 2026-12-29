# LLM API Integration

How the playground talks to LLM providers, using Gemini as the first implementation.

## 1. What is an LLM API?

A hosted endpoint you send a prompt to (with parameters) and receive generated text + metadata (token usage, finish reason). You authenticate with an API key; the provider runs inference and bills by tokens.

## 2. The abstraction

All provider calls go through `BaseProvider` (`app/providers/base.py`):

```python
class BaseProvider(ABC):
    key: str
    def generate(*, model_key, system_prompt, user_prompt,
                 temperature, max_output_tokens, top_p, top_k) -> ProviderResult
```

`ProviderResult` = `{ text, input_tokens, output_tokens, latency_ms }` — a normalized shape so the rest of the app is provider-agnostic. The `registry` maps `provider.key → adapter`.

## 3. The Gemini adapter (`app/providers/gemini.py`)

Uses the `google-genai` SDK:

```python
from google import genai
from google.genai import types

client = genai.Client(api_key=settings.gemini_api_key)
config = types.GenerateContentConfig(
    system_instruction=system_prompt or None,
    temperature=temperature, max_output_tokens=max_output_tokens,
    top_p=top_p, top_k=top_k,
)
resp = client.models.generate_content(model=model_key, contents=user_prompt, config=config)
```

Mapping of our generic request → Gemini:
- `user_prompt` → `contents` (the required user turn)
- `system_prompt` → `system_instruction` (optional)
- params → `GenerateContentConfig`
- usage read from `resp.usage_metadata` (`prompt_token_count`, `candidates_token_count`)

The SDK is imported **lazily** inside `generate()` so the catalog endpoints work even before a key is configured.

## 4. Authentication

- `GEMINI_API_KEY` lives in `backend/.env` (gitignored), loaded via `settings`.
- **Never** in the database, frontend, or committed files. See [security](./security.md).

## 5. Request / response payloads

Internal contracts are in `schemas/generation.py` (`GenerateRequest`, `GenerateResponse`). The adapter translates to/from the provider's native shapes — those shapes never leak past the adapter.

## 6. Errors

Provider failures are caught in `generation_service` and relayed as HTTP `502` with the provider's message. Observed in testing: Gemini `503 UNAVAILABLE` ("high demand") and `404 NOT_FOUND` (model no longer available to new keys — fixed by updating the catalog, no code change). See [error-handling](./error-handling.md).

## 7. Rate limits, timeouts, retries

- The HTTP client has a request timeout.
- **Retries are not yet implemented** — a planned Phase 2/3 improvement, motivated by the intermittent 503s seen in testing (retry transient 5xx with backoff).

## Experiment ideas

- Send the same prompt to `gemini-3.5-flash` vs `gemini-3.5-flash-lite`; compare latency and token counts.
- Inspect `usage_metadata` for a short vs long prompt to see input-token scaling.

## Interview questions

- Why normalize provider responses into a common shape?
- Where should the API key live, and why never in the frontend?
- How would you add retries for transient provider errors without blocking the event loop?
