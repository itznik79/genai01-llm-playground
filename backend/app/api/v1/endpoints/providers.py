from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.catalog import ProviderCreate, ProviderRead, ProviderUpdate
from app.services import catalog_service

router = APIRouter(prefix="/providers", tags=["providers"])


@router.get("", response_model=list[ProviderRead])
def list_providers(db: Session = Depends(get_db)):
    return catalog_service.list_providers(db)


@router.post("", response_model=ProviderRead, status_code=201)
def create_provider(data: ProviderCreate, db: Session = Depends(get_db)):
    return catalog_service.create_provider(db, data)


@router.get("/{provider_id}", response_model=ProviderRead)
def get_provider(provider_id: int, db: Session = Depends(get_db)):
    return catalog_service.get_provider(db, provider_id)


@router.patch("/{provider_id}", response_model=ProviderRead)
def update_provider(
    provider_id: int, data: ProviderUpdate, db: Session = Depends(get_db)
):
    return catalog_service.update_provider(db, provider_id, data)


@router.delete("/{provider_id}", status_code=204)
def delete_provider(provider_id: int, db: Session = Depends(get_db)):
    catalog_service.delete_provider(db, provider_id)
