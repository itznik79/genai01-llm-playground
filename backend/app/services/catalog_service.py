from fastapi import HTTPException
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.models.model import LLMModel
from app.models.provider import Provider
from app.providers.registry import PROVIDER_ADAPTERS
from app.schemas.catalog import (
    CatalogModel,
    CatalogProvider,
    CatalogResponse,
    ModelCreate,
    ModelUpdate,
    ProviderCreate,
    ProviderUpdate,
)
from app.services.capabilities import resolve_params


# ---------- Catalog (what the playground UI reads) ----------
def get_catalog(db: Session) -> CatalogResponse:
    providers = db.scalars(
        select(Provider).where(Provider.enabled.is_(True)).order_by(Provider.label)
    ).all()

    result: list[CatalogProvider] = []
    for p in providers:
        models = [
            CatalogModel(
                model_key=m.model_key,
                label=m.label,
                context_window=m.context_window,
                max_output_tokens_limit=m.max_output_tokens_limit,
                params=resolve_params(p, m),
            )
            for m in sorted(p.models, key=lambda m: m.label)
            if m.enabled
        ]
        result.append(
            CatalogProvider(
                key=p.key,
                label=p.label,
                supports_system_prompt=p.supports_system_prompt,
                models=models,
            )
        )
    return CatalogResponse(providers=result)


# ---------- Provider CRUD ----------
def list_providers(db: Session):
    return db.scalars(select(Provider).order_by(Provider.label)).all()


def get_provider(db: Session, provider_id: int) -> Provider:
    provider = db.get(Provider, provider_id)
    if provider is None:
        raise HTTPException(404, "Provider not found")
    return provider


def create_provider(db: Session, data: ProviderCreate) -> Provider:
    if data.key not in PROVIDER_ADAPTERS:
        raise HTTPException(
            422,
            f"No adapter implemented for provider key '{data.key}'. "
            f"Available: {list(PROVIDER_ADAPTERS)}",
        )
    if db.scalar(select(Provider).where(Provider.key == data.key)):
        raise HTTPException(409, f"Provider '{data.key}' already exists")
    provider = Provider(**data.model_dump())
    db.add(provider)
    db.commit()
    db.refresh(provider)
    return provider


def update_provider(db: Session, provider_id: int, data: ProviderUpdate) -> Provider:
    provider = get_provider(db, provider_id)
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(provider, field, value)
    db.commit()
    db.refresh(provider)
    return provider


def delete_provider(db: Session, provider_id: int) -> None:
    provider = get_provider(db, provider_id)
    db.delete(provider)
    db.commit()


# ---------- Model CRUD ----------
def get_model(db: Session, model_id: int) -> LLMModel:
    model = db.get(LLMModel, model_id)
    if model is None:
        raise HTTPException(404, "Model not found")
    return model


def create_model(db: Session, data: ModelCreate) -> LLMModel:
    if db.get(Provider, data.provider_id) is None:
        raise HTTPException(422, "provider_id does not exist")
    if db.scalar(select(LLMModel).where(LLMModel.model_key == data.model_key)):
        raise HTTPException(409, f"Model '{data.model_key}' already exists")
    model = LLMModel(**data.model_dump())
    db.add(model)
    db.commit()
    db.refresh(model)
    return model


def update_model(db: Session, model_id: int, data: ModelUpdate) -> LLMModel:
    model = get_model(db, model_id)
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(model, field, value)
    db.commit()
    db.refresh(model)
    return model


def delete_model(db: Session, model_id: int) -> None:
    model = get_model(db, model_id)
    db.delete(model)
    db.commit()
