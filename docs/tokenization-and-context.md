# Tokenization & Context

## What is a token?

The unit an LLM processes — roughly a word-piece. It can be a whole word, part of a word, punctuation, or whitespace. Text is split by a **tokenizer**, not by spaces (e.g. "Artificial Intelligence" may be several tokens).

## Input vs output tokens

- **Input tokens** — everything sent: system prompt + user prompt (+ history/context in multi-turn apps).
- **Output tokens** — what the model generates.
- **Total** = input + output. Providers bill per token, usually at different input/output rates.

In this project, `GET /playground/generate` returns `usage.input_tokens` and `usage.output_tokens` (read from Gemini's `usage_metadata`), shown in the **Usage** panel.

## Context window

The maximum tokens a model can consider in one call — the model's working memory. Gemini 3.5 Flash's context window is ~1,048,576 tokens (stored as `context_window` in the catalog).

**Key distinction:** context window (total capacity) ≠ max output tokens (response cap). A 1M context window does **not** mean 1M output tokens; output is separately limited by `max_output_tokens_limit`. See [model-parameters](./model-parameters.md).

## Token limits & estimation

- Requests exceeding the context window are rejected by the provider.
- Rough estimate: ~4 characters ≈ 1 token for English (only an estimate — exact counts come from the tokenizer / `usage_metadata`).

## Context management & truncation

When input approaches the window, strategies include trimming old history, summarizing, or truncating. *(Not needed yet — single-turn generations. Relevant when history/chat is added.)*

## Related feature

The **Usage** panel (`components/metrics/UsageMetrics`) displays input/output/total tokens and latency per generation.

## Experiment ideas

- Send a 1-word vs 1-paragraph prompt; compare `input_tokens`.
- Set `max_output_tokens` very low and watch the response get truncated.

## Interview questions

- Why is billing token-based rather than character-based?
- Context window vs max output tokens?
- How would you handle a prompt that exceeds the context window?
