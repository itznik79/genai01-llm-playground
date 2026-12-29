from pydantic import BaseModel, ConfigDict, Field


class GenerateRequest(BaseModel):
    model_config = ConfigDict(protected_namespaces=())

    model: str  # the model_key to run
    system_prompt: str | None = None
    user_prompt: str = Field(min_length=1)  # required — there must be content
    temperature: float
    max_output_tokens: int = Field(gt=0)
    top_p: float | None = None
    top_k: int | None = None


class TokenUsage(BaseModel):
    input_tokens: int | None = None
    output_tokens: int | None = None


class GenerateResponse(BaseModel):
    model_config = ConfigDict(protected_namespaces=())

    text: str
    usage: TokenUsage
    latency_ms: int
    model: str
    provider: str
