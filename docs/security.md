# Security

## Secrets & API keys

- `GEMINI_API_KEY` lives **only** in `backend/.env` (gitignored), loaded via `settings`.
- **Never** stored in the database, exposed to the frontend, or committed. `.env.example` keeps the key blank.
- Provider API keys are **never** part of the catalog tables — the admin UI manages metadata only, not secrets.
- The frontend never calls the LLM provider directly; it only talks to our backend, which holds the key. This is the core reason the backend exists.

> During development the real key was once pasted into `.env.example` (a committed file) and immediately moved to `.env` — a reminder to keep secrets out of tracked files and to rotate if ever exposed.

## Input validation

- All request bodies validated by Pydantic (types, required fields).
- Generation parameters re-validated server-side against the model's capabilities — the client is never trusted (see [error-handling](./error-handling.md)).

## CORS

- Dev: `allow_origin_regex=r"http://localhost:\d+"` (any local Vite port).
- Production (planned): restrict to the real frontend origin only.

## Transport & ports

- Backend on port **8000** (6000 is blocked by Chrome as an unsafe port).
- Production (planned): HTTPS only.

## Planned hardening (Phase 9)

- **Rate limiting** per IP / key to prevent abuse and runaway provider cost.
- Secrets via a manager (not plain `.env`) in production.
- Request size limits and max token caps to bound cost.
- Structured logging **without** logging secrets or full prompts where sensitive.
- Auth (if multi-user) for the admin CRUD endpoints — currently unauthenticated (fine for local dev only).

## Prompt injection

Untrusted content can attempt to override instructions. Keep trusted instructions in the system prompt, treat user/external content as data, and don't let model output trigger privileged actions unchecked. See [prompt-engineering](./prompt-engineering.md).

## Interview questions

- Why must the LLM API key never reach the frontend?
- `.env` vs `.env.example` — what goes where, and why?
- How would you prevent a single user from running up a huge provider bill?
