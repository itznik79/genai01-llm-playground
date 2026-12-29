# Prompt Experiments & History

Status: **planned (Level 2 / Phase 5)**. The database schema already supports it; the feature (persistence + UI) is not yet built.

## Concept

An **experiment** is one independent generation: a specific prompt + parameters + model → a response, with its metrics (tokens, latency, cost). Experiments are grouped into **sessions** (named workspaces). This is what makes the app a *playground*, not a chatbot — each run is a self-contained, comparable unit.

## Data model (already defined)

```
playground_session (1) ──< (many) playground_experiment
```

An experiment stores `provider`/`model` as **string snapshots**, the prompts, every parameter, the response, and metrics — a historical record that stays accurate even if the catalog changes later. See [database-design](./database-design.md).

## Planned features

| Feature | Notes |
| --- | --- |
| Persist each generation | Write a `playground_experiment` row after a successful generate |
| Experiment history | List past runs, newest first (indexed on `created_at`) |
| Reopen a past experiment | Restore its prompts/params into the editor |
| Search & filter | By provider, model, date, text |
| Compare outputs | Run the same prompt across params/models side by side |
| Prompt templates & saved prompts | Reusable prompts (`prompt_templates` table, to be added) |

## Why not built in Level 1

Level 1 is deliberately *generate + display* only, to keep the first phase focused. Persistence is its own concern (Phase 5/7).

## Experiment ideas (for the user, today)

Even without persistence, you can experiment manually: vary temperature, toggle the system prompt, switch models, and watch the Usage panel.

## Interview questions

- Why store provider/model as strings on the experiment instead of foreign keys?
- How would you design "compare two models on the same prompt"?
- Sessions vs experiments — what's the relationship and why?
