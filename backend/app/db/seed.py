"""Seed the catalog with the first provider (Gemini) and a couple of models.

Run once:   python -m app.db.seed
Idempotent: existing rows are skipped, so it's safe to re-run.
"""

from sqlalchemy import select

from app.db.session import SessionLocal
from app.models.model import LLMModel
from app.models.provider import Provider

GEMINI_PARAMS = {
    "temperature": {"min": 0.0, "max": 2.0, "default": 0.7},
    "top_p": {"supported": True, "min": 0.0, "max": 1.0, "default": 0.95},
    "top_k": {"supported": True, "min": 1, "max": 100, "default": 40},
}

GEMINI_MODELS = [
    {
        "model_key": "gemini-3.5-flash",
        "label": "Gemini 3.5 Flash",
        "context_window": 1048576,
        "max_output_tokens_limit": 65536,
    },
    {
        "model_key": "gemini-3.5-flash-lite",
        "label": "Gemini 3.5 Flash Lite",
        "context_window": 1048576,
        "max_output_tokens_limit": 65536,
    },
]


def seed() -> None:
    db = SessionLocal()
    try:
        provider = db.scalar(select(Provider).where(Provider.key == "gemini"))
        if provider is None:
            provider = Provider(
                key="gemini",
                label="Google Gemini",
                enabled=True,
                supports_system_prompt=True,
                params=GEMINI_PARAMS,
            )
            db.add(provider)
            db.flush()  # assign provider.id before creating models
            print("Created provider: gemini")
        else:
            print("Provider 'gemini' already exists — skipping")

        for m in GEMINI_MODELS:
            if db.scalar(select(LLMModel).where(LLMModel.model_key == m["model_key"])):
                print(f"Model '{m['model_key']}' already exists — skipping")
                continue
            db.add(LLMModel(provider_id=provider.id, enabled=True, **m))
            print(f"Created model: {m['model_key']}")

        db.commit()
        print("Seed complete.")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
