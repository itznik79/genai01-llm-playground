# Interview Questions

Consolidated Q&A across the curriculum. Each topic's doc has more.

## LLM fundamentals

- What is an LLM and how does it generate text? (next-token prediction over tokens)
- Difference between AI, ML, deep learning, and generative AI?
- Pre-training vs inference?
- Hosted vs open-weight models — trade-offs?

## Prompt engineering

- System vs user vs assistant messages?
- Why is the user prompt required but the system prompt optional?
- Zero-shot vs few-shot — when use each?
- What is prompt injection and how do you mitigate it?

## Model parameters

- Temperature vs top-p vs top-k?
- Context window vs max output tokens?
- Why validate parameter bounds on the server even if the UI does?

## Tokens & context

- Why is billing token-based?
- How would you handle a prompt exceeding the context window?
- Input vs output tokens?

## API integration

- Why normalize provider responses into a common shape?
- Where should the API key live, and why never in the frontend?
- How would you add retries for transient 5xx errors without blocking?

## Architecture

- Explain the adapter pattern used for providers. How do you add OpenAI?
- Why keep endpoints thin and put logic in services?
- How does the catalog make the UI "dynamic"? What changes when you add a model?

## Database

- Why store provider/model as strings on an experiment instead of FKs?
- Why put capability rules on the provider and inherit them per model?
- What runs on deploy to keep the schema correct? (Alembic migrations)

## API design

- Why `502` for a provider failure vs `500`?
- How is request validation layered (Pydantic + capability checks)?

## Error handling & resilience

- How do you cancel an in-flight request in the browser?
- How would you make the app resilient to Gemini's 503s?

## Streaming (planned)

- SSE vs WebSockets?
- How do async generators enable streaming in FastAPI?
- What is time-to-first-token?

## Security

- Why must the API key never reach the frontend?
- `.env` vs `.env.example`?
- How do you prevent runaway provider cost from one user?

## Testing

- How do you test code that calls a paid external API? (mock the adapter)
- Unit vs integration test boundaries here?

## React / frontend

- Why separate services (I/O) from hooks (logic) from components (presentation)?
- How do you render UI dynamically from backend-provided capabilities?
- Why mirror backend contracts as TypeScript types?
