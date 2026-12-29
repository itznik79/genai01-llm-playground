# Streaming

Status: **planned (Phase 6)**. Current generation is non-streaming: one request → one full response.

## Streaming vs non-streaming

- **Non-streaming (now):** the server waits for the full completion, then returns it. Simple, but the user stares at a spinner for the whole latency.
- **Streaming (planned):** tokens are sent as they're generated, so text appears progressively — better perceived performance and the ability to stop early.

## How it will work

- **Server-Sent Events (SSE):** a one-way `text/event-stream` from server to browser; each chunk is an event. Simpler than WebSockets for this one-way case.
- **Async generators (FastAPI):** the endpoint yields chunks as the provider streams them:
  ```python
  async def event_stream():
      async for chunk in adapter.stream(...):
          yield f"data: {chunk}\n\n"
  return StreamingResponse(event_stream(), media_type="text/event-stream")
  ```
- **Provider side:** Gemini's SDK supports streaming generation; the adapter gains a `stream()` method alongside `generate()`.
- **Frontend:** consume the stream (`EventSource` or `fetch` + `ReadableStream`), appending chunks to the response view.

## Planned features (Phase 6)

- Streaming endpoint (`POST /playground/stream`).
- Progressive rendering in `ResponseViewer`.
- **Stop generation** mid-stream (the UI already has a Stop button + `AbortController` wired via `useGenerate`).
- Stream status + **time-to-first-token** metric.

## Interview questions

- SSE vs WebSockets — when choose SSE?
- How do async generators enable streaming in FastAPI?
- What is time-to-first-token and why does it matter for UX?
