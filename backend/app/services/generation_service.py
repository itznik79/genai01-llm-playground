from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.model import LLMModel
from app.providers.registry import get_adapter
from app.schemas.generation import GenerateRequest, GenerateResponse, TokenUsage
from app.services.capabilities import resolve_params


def _check_range(name: str, value: float, spec: dict) -> None:
    lo, hi = spec.get("min"), spec.get("max")
    if lo is not None and value < lo:
        raise HTTPException(422, f"{name} must be >= {lo}")
    if hi is not None and value > hi:
        raise HTTPException(422, f"{name} must be <= {hi}")


def _validate(req: GenerateRequest, provider, model: LLMModel, params: dict) -> None:
    if req.system_prompt and not provider.supports_system_prompt:
        raise HTTPException(422, "This provider does not support system prompts")

    if req.max_output_tokens > model.max_output_tokens_limit:
        raise HTTPException(
            422,
            f"max_output_tokens exceeds this model's limit of {model.max_output_tokens_limit}",
        )

    temperature_spec = params.get("temperature")
    if isinstance(temperature_spec, dict):
        _check_range("temperature", req.temperature, temperature_spec)

    if req.top_p is not None:
        spec = params.get("top_p") or {}
        if not spec.get("supported", False):
            raise HTTPException(422, "top_p is not supported by this model")
        _check_range("top_p", req.top_p, spec)

    if req.top_k is not None:
        spec = params.get("top_k") or {}
        if not spec.get("supported", False):
            raise HTTPException(422, "top_k is not supported by this model")
        _check_range("top_k", req.top_k, spec)


def generate(db: Session, req: GenerateRequest) -> GenerateResponse:
    model = db.scalar(
        select(LLMModel).where(
            LLMModel.model_key == req.model, LLMModel.enabled.is_(True)
        )
    )
    if model is None:
        raise HTTPException(404, f"Model '{req.model}' not found or disabled")

    provider = model.provider
    if not provider.enabled:
        raise HTTPException(404, f"Provider '{provider.key}' is disabled")

    params = resolve_params(provider, model)
    _validate(req, provider, model, params)

    try:
        adapter = get_adapter(provider.key)
    except ValueError as exc:
        raise HTTPException(422, str(exc))

    try:
        result = adapter.generate(
            model_key=model.model_key,
            system_prompt=req.system_prompt,
            user_prompt=req.user_prompt,
            temperature=req.temperature,
            max_output_tokens=req.max_output_tokens,
            top_p=req.top_p,
            top_k=req.top_k,
        )
    except Exception as exc:  # noqa: BLE001 — relay any provider failure as 502
        raise HTTPException(502, f"Provider error: {exc}")

    return GenerateResponse(
        text=result.text,
        usage=TokenUsage(
            input_tokens=result.input_tokens, output_tokens=result.output_tokens
        ),
        latency_ms=result.latency_ms,
        model=model.model_key,
        provider=provider.key,
    )
