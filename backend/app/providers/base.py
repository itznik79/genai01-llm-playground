from abc import ABC, abstractmethod
from dataclasses import dataclass


@dataclass
class ProviderResult:
    """Normalized result every adapter must return, regardless of provider."""

    text: str
    input_tokens: int | None
    output_tokens: int | None
    latency_ms: int


class BaseProvider(ABC):
    """Contract every provider adapter implements.

    The service layer only ever talks to this interface, so provider-specific
    details (auth, request/response shapes) never leak past the adapter.
    """

    key: str

    @abstractmethod
    def generate(
        self,
        *,
        model_key: str,
        system_prompt: str | None,
        user_prompt: str,
        temperature: float,
        max_output_tokens: int,
        top_p: float | None,
        top_k: int | None,
    ) -> ProviderResult:
        """Call the provider and return a normalized ProviderResult."""
        raise NotImplementedError
