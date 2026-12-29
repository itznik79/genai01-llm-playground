import time

from app.core.config import settings
from app.providers.base import BaseProvider, ProviderResult


class GeminiProvider(BaseProvider):
    key = "gemini"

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
        # Imported lazily so the catalog endpoints work even before the SDK/key
        # is set up — the SDK is only needed at generation time.
        from google import genai
        from google.genai import types

        if not settings.gemini_api_key:
            raise RuntimeError("GEMINI_API_KEY is not configured")

        client = genai.Client(api_key=settings.gemini_api_key)

        config = types.GenerateContentConfig(
            system_instruction=system_prompt or None,
            temperature=temperature,
            max_output_tokens=max_output_tokens,
            top_p=top_p,
            top_k=top_k,
        )

        t0 = time.perf_counter()
        resp = client.models.generate_content(
            model=model_key, contents=user_prompt, config=config
        )
        latency_ms = int((time.perf_counter() - t0) * 1000)

        usage = getattr(resp, "usage_metadata", None)
        return ProviderResult(
            text=resp.text or "",
            input_tokens=getattr(usage, "prompt_token_count", None),
            output_tokens=getattr(usage, "candidates_token_count", None),
            latency_ms=latency_ms,
        )
