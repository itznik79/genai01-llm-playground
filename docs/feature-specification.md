# Feature Specification

Features are organized into three levels. Status reflects the current build.

## Level 1 — Core Playground

| # | Feature | Status |
| --- | --- | --- |
| 1 | Select an LLM model | ✅ |
| 2 | Enter system prompt | ✅ |
| 3 | Enter user prompt | ✅ |
| 4 | Configure temperature | ✅ |
| 5 | Configure max output tokens | ✅ |
| 6 | Configure Top-P / Top-K where supported | ✅ |
| 7 | Generate AI responses | ✅ |
| 8 | Display generated output | ✅ |
| 9 | Copy / clear / regenerate | ✅ |
| 10 | Loading & error states | ✅ |

All parameter controls are **dynamic** — rendered from the selected model's capabilities (a control appears only if the model supports it, with bounds from the catalog). See [model-parameters](./model-parameters.md).

## Level 2 — Intermediate

| # | Feature | Status |
| --- | --- | --- |
| 1 | Streaming responses | ⬜ |
| 2 | Progressive rendering | ⬜ |
| 3 | Token usage tracking | ✅ |
| 4 | Latency measurement | ✅ |
| 5 | Prompt templates | ⬜ |
| 6 | Saved prompts | ⬜ |
| 7 | Experiment history | ⬜ |
| 8 | Search & filter history | ⬜ |
| 9 | Compare prompt outputs | ⬜ |
| 10 | Markdown / code rendering | ⬜ |
| 11 | Request cancellation | ✅ (Stop button aborts the request) |
| 12 | Structured JSON output | ⬜ |

## Level 3 — Advanced

| # | Feature | Status |
| --- | --- | --- |
| 1 | Multiple providers | 🟡 Abstraction ready; only Gemini implemented |
| 2 | Compare models | ⬜ |
| 3 | Cost estimation | ⬜ |
| 4 | Prompt versioning | ⬜ |
| 5 | Response evaluation | ⬜ |
| 6 | Model benchmarking | ⬜ |
| 7 | Retry mechanisms | ⬜ (needed — observed Gemini 503s in testing) |
| 8 | Rate limiting | ⬜ |
| 9 | Logging & observability | ⬜ |
| 10 | Provider-specific capabilities | ✅ (capability registry per provider/model) |

## Bonus (already built, beyond the base spec)

- **Admin catalog management** — full CRUD for providers and models via API, so models can be added/edited/disabled at runtime without code changes.
- **Light/dark theme.**
