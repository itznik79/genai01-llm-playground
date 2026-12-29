# Prompt Engineering

## What is a prompt?

The input/instruction given to an LLM that tells it what to do. Quality of output depends heavily on prompt quality.

## Message roles

| Role | Purpose | In this project |
| --- | --- | --- |
| System | Defines behavior, persona, constraints | `system_prompt` (optional) → Gemini `system_instruction` |
| User | The actual request | `user_prompt` (required) → Gemini `contents` |
| Assistant | The model's reply | the returned `text` |

**Why user is required and system optional:** every chat LLM needs content to respond to. A system prompt alone has no user turn to answer, so providers reject it. The meaningful experiment is *user-only* vs *system+user* (same user prompt) to see how the system prompt steers output.

## Techniques

- **Role prompting** — "You are a senior backend engineer…" sets expertise/voice.
- **Instruction prompting** — explicit, numbered requirements.
- **Zero-shot** — ask directly, no examples.
- **One-shot / few-shot** — include 1 or more input→output examples to shape format/behavior.
- **Context-based** — supply reference material the model should use.
- **Constraints** — length, format, tone ("answer in one sentence", "return JSON").
- **Iteration** — refine based on outputs.

### Bad vs better

```
Bad:    Explain databases.

Better: You are a senior backend engineer. Explain relational databases to a
        developer with 2 years' experience. Cover: 1) what they are,
        2) tables & relationships, 3) primary/foreign keys, 4) examples.
        Use simple language and SQL snippets.
```

## Prompt injection (awareness)

Untrusted input can try to override your system prompt ("ignore previous instructions…"). Treat external/user content as data, not instructions; keep trusted instructions in the system prompt; validate/segregate untrusted input. Deeper coverage belongs in [security](./security.md).

## Related features

- System/User prompt editors (`components/prompt-editor/`).
- Planned: prompt templates, saved prompts, experiment history (Level 2 — see [prompt-experiments](./prompt-experiments.md)).

## Experiment ideas

- Same user prompt, with vs without a system prompt — compare tone/format.
- Zero-shot vs few-shot for a classification task — compare consistency.

## Interview questions

- System vs user vs assistant messages?
- Zero-shot vs few-shot — when use each?
- What is prompt injection and how do you mitigate it?
