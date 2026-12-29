from datetime import datetime
from typing import Any

from pydantic import BaseModel, ConfigDict, Field

# protected_namespaces=() silences Pydantic's warning about fields starting with "model_".
_MODEL_CFG = ConfigDict(protected_namespaces=())


# ---------- Provider CRUD ----------
class ProviderCreate(BaseModel):
    key: str
    label: str
    enabled: bool = True
    supports_system_prompt: bool = True
    params: dict[str, Any] = Field(default_factory=dict)


class ProviderUpdate(BaseModel):
    label: str | None = None
    enabled: bool | None = None
    supports_system_prompt: bool | None = None
    params: dict[str, Any] | None = None


class ProviderRead(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    key: str
    label: str
    enabled: bool
    supports_system_prompt: bool
    params: dict[str, Any]
    created_at: datetime


# ---------- Model CRUD ----------
class ModelCreate(BaseModel):
    model_config = _MODEL_CFG

    provider_id: int
    model_key: str
    label: str
    context_window: int | None = None
    max_output_tokens_limit: int
    enabled: bool = True
    params_override: dict[str, Any] | None = None


class ModelUpdate(BaseModel):
    model_config = _MODEL_CFG

    label: str | None = None
    context_window: int | None = None
    max_output_tokens_limit: int | None = None
    enabled: bool | None = None
    params_override: dict[str, Any] | None = None


class ModelRead(BaseModel):
    model_config = ConfigDict(from_attributes=True, protected_namespaces=())

    id: int
    provider_id: int
    model_key: str
    label: str
    context_window: int | None
    max_output_tokens_limit: int
    enabled: bool
    params_override: dict[str, Any] | None
    created_at: datetime


# ---------- Catalog (what the playground UI consumes) ----------
class CatalogModel(BaseModel):
    model_config = _MODEL_CFG

    model_key: str
    label: str
    context_window: int | None
    max_output_tokens_limit: int
    params: dict[str, Any]  # resolved = provider.params + model.params_override


class CatalogProvider(BaseModel):
    key: str
    label: str
    supports_system_prompt: bool
    models: list[CatalogModel]


class CatalogResponse(BaseModel):
    providers: list[CatalogProvider]
