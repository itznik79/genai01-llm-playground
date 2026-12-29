from app.providers.base import BaseProvider
from app.providers.gemini import GeminiProvider

# Maps a provider.key → its adapter instance.
# Add new providers here (one line each): "openai": OpenAIProvider(), etc.
PROVIDER_ADAPTERS: dict[str, BaseProvider] = {
    GeminiProvider.key: GeminiProvider(),
}


def get_adapter(provider_key: str) -> BaseProvider:
    adapter = PROVIDER_ADAPTERS.get(provider_key)
    if adapter is None:
        raise ValueError(
            f"No adapter implemented for provider '{provider_key}'. "
            f"Available: {list(PROVIDER_ADAPTERS)}"
        )
    return adapter
