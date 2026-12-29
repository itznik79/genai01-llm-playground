# Model Parameters

How generation is controlled, and how each parameter maps to this project.

## Temperature

- **Definition:** controls randomness of token selection.
- **How:** scales the probability distribution before sampling. Low → sharper (predictable); high → flatter (varied).
- **Range here:** `0.0–2.0`, default `0.7` (from the Gemini provider's `params`).
- **Related feature:** the Temperature slider (bounds from the catalog).
- **Experiment:** "Name my AI startup" at `0.0` vs `1.5` — observe repeatability vs variety.

## Top-P (nucleus sampling)

- **Definition:** consider the smallest set of tokens whose cumulative probability ≥ P, sample from them.
- **How:** dynamically sized candidate pool; `0.95` keeps the top 95% probability mass.
- **Range here:** `0.0–1.0`, default `0.95`.
- **Related feature:** Top-P slider (shown only if `params.top_p.supported`).

## Top-K

- **Definition:** consider only the K most likely tokens.
- **How:** fixed-size candidate pool.
- **Range here:** `1–100`, default `40` (Gemini supports it; OpenAI does not — the control hides for providers without it).
- **Related feature:** Top-K input, conditionally rendered.

## Max output tokens

- **Definition:** cap on how many tokens the model may generate.
- **How:** generation stops at this limit (may truncate).
- **Range here:** `1 – model.max_output_tokens_limit` (e.g. 65536 for Gemini 3.5 Flash). The user types any value; the backend validates against the limit.
- **Distinction:** context window = total input+output capacity; max output tokens = response cap only. See [tokenization-and-context](./tokenization-and-context.md).

## Stop sequences

- **Definition:** strings that halt generation when produced. *(Not yet exposed in the UI — future.)*

## Sampling vs model selection

- **Sampling** = how the next token is chosen (temperature/top-p/top-k).
- **Model selection** = which model runs (`model_key`), chosen via the dropdown; different models differ in quality, speed, context, cost, and supported params.

## How "dynamic" works here

Each parameter control is rendered **from the model's capabilities** in the catalog: the control only appears if supported, and its min/max/default come from `params`. The backend **re-validates** every value server-side — the UI bounds are convenience, not the gate. See [api-design](./api-design.md).

## Interview questions

- Difference between temperature, top-p, and top-k?
- Why can top-p and top-k be combined, and what does each constrain?
- Why validate parameter bounds on the server even if the UI already does?
- Context window vs max output tokens — what's the difference?
