from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.catalog import CatalogResponse, ModelCreate, ModelRead, ModelUpdate
from app.services import catalog_service

router = APIRouter(prefix="/models", tags=["models"])


@router.get("", response_model=CatalogResponse)
def get_catalog(db: Session = Depends(get_db)):
    """The catalog the playground UI reads: providers with their enabled models."""
    return catalog_service.get_catalog(db)


@router.post("", response_model=ModelRead, status_code=201)
def create_model(data: ModelCreate, db: Session = Depends(get_db)):
    return catalog_service.create_model(db, data)


@router.get("/{model_id}", response_model=ModelRead)
def get_model(model_id: int, db: Session = Depends(get_db)):
    return catalog_service.get_model(db, model_id)


@router.patch("/{model_id}", response_model=ModelRead)
def update_model(model_id: int, data: ModelUpdate, db: Session = Depends(get_db)):
    return catalog_service.update_model(db, model_id, data)


@router.delete("/{model_id}", status_code=204)
def delete_model(model_id: int, db: Session = Depends(get_db)):
    catalog_service.delete_model(db, model_id)
