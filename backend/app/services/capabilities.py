from app.models.model import LLMModel
from app.models.provider import Provider


def resolve_params(provider: Provider, model: LLMModel) -> dict:
    """Effective capabilities = provider rules, overridden per-model if present."""
    params = dict(provider.params or {})
    if model.params_override:
        params.update(model.params_override)
    return params
