<!-- We are building a web application where developers can experiment with Large Language Models (LLMs) by changing prompts, model parameters and configurations, and observing how the AI responds.

Think of it as a simplified version of the playground interfaces provided by AI model providers.

A user should be able to:
1. Select an AI model.
2. Write a system prompt.
3. Write a user prompt.
4. Configure parameters such as temperature and maximum output tokens.
5. Send the request to an LLM.
6. Receive and display the response.
7. Inspect token usage and response latency.
8. Experiment with different prompts and configurations.
9. Compare responses.
10. Save useful experiments.

Suppose you enter:
    System prompt: You are an experienced software engineer.
    Explain technical concepts in simple language.
    Always provide practical examples.

    User prompt: Explain how Redis caching works.
 -->

<!-- # Project: LLM Playground – Complete GenAI Learning & Development Project

Act as a Senior AI Engineer, Python Backend Architect and Full-Stack Software Architect.

I want to build a professional **LLM Playground** as my first practical Generative AI project.

The main objective is to learn GenAI progressively by understanding concepts and implementing real application features.

This should not be just a chatbot. It should be a developer-oriented playground where I can experiment with LLMs, prompts, model parameters, token usage, streaming, model comparisons and other GenAI capabilities.

**Important:** Build this project progressively, one phase and feature at a time. Do not generate the entire application in one go.

---

# 1. Technology Stack

### Frontend
- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios or Fetch API

### Backend
- Python
- FastAPI
- Pydantic
- Uvicorn
- SQLAlchemy 2.x
- Alembic

### GenAI
- Start with Google Gemini API.
- Keep architecture extensible for OpenAI and Anthropic.
- Use direct provider API integration initially.
- Do not introduce LangChain or LangGraph yet.

### Database and Development
- PostgreSQL
- Docker and Docker Compose
- Git and GitHub
- Pytest
- React Testing Library
- Postman

Keep the setup lightweight and suitable for local development on an Apple Silicon MacBook. Avoid unnecessary paid dependencies.

---

# 2. Project Folder Structure

Establish the following modular structure. Expand it where necessary without introducing unnecessary complexity.

```text
llm-playground/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   ├── playground/
│   │   │   ├── prompt-editor/
│   │   │   ├── model-settings/
│   │   │   ├── response-viewer/
│   │   │   └── metrics/
│   │   ├── pages/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   ├── utils/
│   │   ├── constants/
│   │   ├── layouts/
│   │   ├── router/
│   │   ├── styles/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   │   └── v1/
│   │   │       └── endpoints/
│   │   ├── core/
│   │   ├── schemas/
│   │   ├── services/
│   │   ├── providers/
│   │   ├── repositories/
│   │   ├── models/
│   │   ├── db/
│   │   ├── utils/
│   │   └── main.py
│   ├── migrations/
│   ├── tests/
│   │   ├── unit/
│   │   ├── integration/
│   │   └── conftest.py
│   ├── .env.example
│   └── requirements.txt
│
├── docs/
│   ├── project-overview.md
│   ├── learning-roadmap.md
│   ├── feature-specification.md
│   ├── llm-basics.md
│   ├── prompt-engineering.md
│   ├── prompt-experiments.md
│   ├── model-parameters.md
│   ├── tokenization-and-context.md
│   ├── llm-api-integration.md
│   ├── architecture.md
│   ├── api-design.md
│   ├── database-design.md
│   ├── streaming.md
│   ├── error-handling.md
│   ├── testing-strategy.md
│   ├── security.md
│   ├── deployment.md
│   └── interview-questions.md
│
├── docker-compose.yml
├── .gitignore
└── README.md
```

Every file should have a clear responsibility. Do not create unnecessary empty modules.

---

# 3. Application Features

Organize features into three levels.

## Level 1 – Core Playground

1. Select an LLM model.
2. Enter system prompts.
3. Enter user prompts.
4. Configure temperature.
5. Configure maximum output tokens.
6. Configure Top-P and Top-K where supported.
7. Generate AI responses.
8. Display generated output.
9. Copy, clear and regenerate responses.
10. Display loading and error states.

## Level 2 – Intermediate Features

1. Streaming responses.
2. Progressive response rendering.
3. Token usage tracking.
4. Latency measurement.
5. Prompt templates.
6. Saved prompts.
7. Prompt experiment history.
8. Search and filter history.
9. Compare prompt outputs.
10. Markdown and code syntax rendering.
11. Request cancellation.
12. Structured JSON output.

## Level 3 – Advanced Features

1. Multiple LLM providers.
2. Compare different models.
3. Cost estimation.
4. Prompt versioning.
5. Response evaluation.
6. Model benchmarking.
7. Retry mechanisms.
8. Rate limiting.
9. Logging and observability.
10. Provider-specific model capabilities.

All features must be implemented in their respective phases.

---

# 4. GenAI Learning Curriculum

Create detailed learning documentation covering these concepts.

### Module 1 – AI and LLM Fundamentals
- Artificial Intelligence.
- Machine Learning.
- Deep Learning.
- Generative AI.
- Large Language Models.
- How LLMs generate responses.
- Transformer architecture at a high level.
- Pre-training and inference.
- LLM providers.
- Hosted versus open-weight models.

### Module 2 – Prompt Engineering
- What is a prompt?
- System, developer, user and assistant messages.
- Role prompting.
- Instruction prompting.
- Zero-shot prompting.
- One-shot and few-shot prompting.
- Context-based prompting.
- Prompt constraints.
- Prompt iteration.
- Prompt injection basics.

### Module 3 – Model Parameters
- Temperature.
- Top-P.
- Top-K.
- Maximum output tokens.
- Stop sequences.
- Sampling.
- Model selection.
- Model capabilities.

### Module 4 – Tokens and Context
- What is a token?
- Tokenization.
- Tokenizers.
- Input and output tokens.
- Context window.
- Token limits.
- Token estimation.
- Context management.
- Truncation.

### Module 5 – LLM API Integration
- What is an LLM API?
- HTTP requests and responses.
- API authentication.
- Provider SDKs.
- Request payloads.
- Response payloads.
- API errors.
- Rate limiting.
- Timeouts and retries.

### Module 6 – Streaming and Structured Outputs
- Streaming versus non-streaming.
- Server-Sent Events.
- Async generators.
- Structured JSON output.
- JSON schema.
- Pydantic validation.
- Parsing model responses.

### Module 7 – Production GenAI
- Token usage.
- Cost estimation.
- Latency optimization.
- API security.
- Rate limiting.
- Logging.
- Monitoring.
- Testing.
- Response evaluation.
- Deployment.

For every concept, document:
1. Definition.
2. Why it matters.
3. How it works.
4. Practical example.
5. Related project feature.
6. Experiment to perform.
7. Interview questions.

---

# 5. Technical Architecture

Use a modular architecture with clear separation between frontend, backend, provider integration and database.

### Frontend responsibilities
- Prompt management.
- Model configuration.
- API communication.
- Response rendering.
- Usage metrics.
- Experiment management.

### Backend responsibilities
- Request validation.
- LLM provider integration.
- Prompt processing.
- Generation.
- Streaming.
- Error handling.
- Usage tracking.
- Database operations.

### Provider architecture

Create a provider abstraction so that Gemini, OpenAI and Anthropic can be integrated independently.

Use a common internal request and response structure.

Handle provider differences in:
- Supported parameters.
- Model capabilities.
- Token usage.
- Streaming.
- Structured output.
- Error responses.

Gemini should be the first working provider.

Do not assume all providers support identical functionality.

### Database

Initially design:

**playground_sessions**
- id
- title
- created_at
- updated_at

**playground_experiments**
- id
- session_id
- provider
- model
- system_prompt
- user_prompt
- temperature
- max_output_tokens
- top_p
- top_k
- response
- input_tokens
- output_tokens
- latency_ms
- estimated_cost
- created_at

Define relationships, constraints and indexes appropriately.

Do not store provider API keys in the database.

---

# 6. API Design

Prepare API contracts for:

```text
GET    /api/v1/health

GET    /api/v1/models

POST   /api/v1/playground/generate

POST   /api/v1/playground/stream

POST   /api/v1/experiments

GET    /api/v1/experiments

GET    /api/v1/experiments/{id}

DELETE /api/v1/experiments/{id}
```

For each endpoint document:
- Purpose.
- Request schema.
- Response schema.
- Validation.
- Error cases.
- Example request and response.

Add endpoints only when required by the feature specifications.

---

# 7. Detailed Development Roadmap

Follow the phases in this exact order.

## Phase 0 – Project Foundation

**Learn:**
- Full-stack project architecture.
- Frontend/backend separation.
- Environment configuration.
- Basic Docker and database setup.

**Implement:**
- Create project folders.
- Set up React and TypeScript.
- Set up Python and FastAPI.
- Configure dependencies.
- Configure environment variables.
- Set up Docker Compose and PostgreSQL.
- Create initial documentation.
- Verify application startup.

**Deliverable:** Complete development foundation.

## Phase 1 – LLM Fundamentals and First API Call

**Learn:**
- AI, ML and Generative AI.
- LLM fundamentals.
- How LLMs generate text.
- Transformer architecture basics.
- LLM providers and models.
- Prompts and message roles.
- Tokens and context windows.
- LLM APIs.

**Implement:**
- Obtain Gemini API access.
- Configure credentials.
- Make the first Python API call.
- Experiment with different prompts.
- Inspect request and response payloads.
- Document observations.

**Deliverable:** First successful LLM API request.

## Phase 2 – Gemini Integration with FastAPI

**Learn:**
- FastAPI routing.
- Pydantic schemas.
- Async programming.
- Provider SDK integration.
- HTTP request/response lifecycle.
- Authentication.
- Error handling.
- Timeouts, retries and rate limits.

**Implement:**
- Create Gemini provider.
- Create generation endpoint.
- Implement request validation.
- Implement provider service.
- Handle API errors.
- Add backend tests.

**Deliverable:** Functional and tested LLM backend.

## Phase 3 – React Playground UI

**Learn:**
- React components.
- TypeScript.
- React state.
- API integration.
- Loading and error handling.

**Implement:**
- Model selector.
- System prompt editor.
- User prompt editor.
- Parameter controls.
- Generate button.
- Response viewer.
- Copy and clear actions.
- Connect frontend and backend.

**Deliverable:** Working full-stack LLM Playground.

## Phase 4 – Model Parameters and Usage Analytics

**Learn:**
- Temperature.
- Top-P and Top-K.
- Maximum output tokens.
- Token consumption.
- Context limitations.
- Latency.
- Cost estimation.

**Implement:**
- Dynamic parameter controls.
- Model capability validation.
- Input/output token metrics.
- Total token usage.
- Latency measurement.
- Configurable cost estimation.
- Parameter experimentation.

**Deliverable:** Configurable playground with usage analytics.

## Phase 5 – Prompt Experiments and History

**Learn:**
- Zero-shot and few-shot prompting.
- Role prompting.
- Prompt templates.
- Prompt iteration.
- CRUD operations.
- Experiment management.

**Implement:**
- Reusable prompt templates.
- Save prompts.
- Experiment history.
- Search and filter.
- Reopen previous experiments.
- Compare prompt responses.

**Deliverable:** Prompt experimentation module.

## Phase 6 – Streaming

**Learn:**
- Streaming fundamentals.
- SSE.
- Async generators.
- Incremental rendering.
- Cancellation and stream errors.

**Implement:**
- Streaming backend endpoint.
- Progressive frontend rendering.
- Stop generation.
- Stream status.
- Time-to-first-token metrics.

**Deliverable:** Real-time streaming functionality.

## Phase 7 – Database and Persistence

**Learn:**
- PostgreSQL.
- SQLAlchemy ORM.
- Relationships.
- Alembic.
- Repository pattern.

**Implement:**
- Create database models.
- Create migrations.
- Persist experiments.
- Save prompt history.
- Retrieve, search and delete records.
- Add appropriate indexes.

**Deliverable:** Persistent experiment management.

## Phase 8 – Multiple Providers and Advanced Features

**Learn:**
- Adapter pattern.
- Provider abstraction.
- Model capabilities.
- Structured generation.
- JSON schema.
- Model evaluation.

**Implement:**
- OpenAI integration.
- Anthropic integration.
- Cross-model comparison.
- Structured JSON output.
- Schema validation.
- Basic response evaluation.
- Model benchmarking.

**Deliverable:** Multi-provider LLM Playground.

## Phase 9 – Testing, Security and Deployment

**Learn:**
- Unit and integration testing.
- API security.
- Rate limiting.
- Retry mechanisms.
- Logging and monitoring.
- Docker and deployment.

**Implement:**
- Backend tests.
- Frontend tests.
- Mock provider tests.
- Secure secret management.
- Input validation.
- Rate limiting.
- Structured logging.
- Dockerized deployment.
- Complete documentation.

**Deliverable:** Tested and deployable portfolio project.

---

# 8. UI/UX Requirements

Create a professional developer-oriented interface.

Suggested layout:
- Left sidebar: Playground, History and Settings.
- Main panel: Prompt editor and generated response.
- Right panel: Model selection, parameters and usage metrics.

Requirements:
- Clean and modern design.
- Light and dark themes.
- Responsive layout.
- Reusable components.
- Clear loading and error states.
- Good developer experience.

Prioritize usability over decorative complexity.

---

# 9. Documentation

Maintain the following documentation inside `docs/`:

- Project overview.
- Learning roadmap.
- Feature specifications.
- LLM fundamentals.
- Prompt engineering.
- Prompt experiments.
- Model parameters.
- Tokenization and context.
- LLM API integration.
- System architecture.
- API design.
- Database design.
- Streaming.
- Error handling.
- Testing strategy.
- Security.
- Deployment.
- Interview questions.

Keep documentation updated as each phase is implemented.

---

# 10. Engineering Rules

1. Write modular and maintainable code.
2. Use TypeScript and Pydantic properly.
3. Keep provider logic separate.
4. Never expose API keys in frontend code.
5. Avoid unnecessary abstractions and dependencies.
6. Add error handling and validation.
7. Write tests for important functionality.
8. Use async programming appropriately.
9. Do not hardcode provider pricing.
10. Do not introduce LangChain or LangGraph prematurely.
11. Do not implement future phases early.
12. Explain important architectural decisions.
13. Prefer small, focused implementation tasks over large code dumps.

**Learning is as important as implementation.** Explain the code and concepts rather than simply generating files.

---

# 11. Execution Instructions

Start by inspecting the existing repository.

Execute **Phase 0 only**.

During this phase:

1. Establish the folder structure.
2. Configure frontend and backend.
3. Configure dependencies.
4. Configure environment files.
5. Configure Docker Compose and PostgreSQL.
6. Create project documentation.
7. Define architecture and API contracts.
8. Create the complete learning and development roadmap.
9. Verify local startup.
10. Report all created and modified files.

Do not implement Gemini generation, streaming, prompt history or other future-phase functionality yet.

At completion, provide:
- Final folder structure.
- Files created.
- Dependency decisions.
- Architecture explanation.
- Setup and run commands.
- Environment configuration.
- Phase 0 completion checklist.
- Exact tasks for Phase 1.

Maintain two separate progress trackers throughout the project:

**Learning progress:** Concepts understood and practical exercises completed.

**Development progress:** Features implemented and tested.

Do not mark a learning topic complete merely because its corresponding feature has been implemented.

Only move to the next phase when the current phase meets its completion criteria.

## Final Objective

Build a complete, professional LLM Playground that teaches me GenAI from fundamentals to production-level application development through practical implementation.

The final project should demonstrate genuine understanding of LLM APIs, prompt engineering, model configuration, token management, streaming, provider integrations and full-stack AI engineering.

It should also be suitable for my GitHub portfolio and software engineering interviews.

**Start with Phase 0 only.** -->