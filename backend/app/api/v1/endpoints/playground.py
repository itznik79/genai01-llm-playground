from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.generation import GenerateRequest, GenerateResponse
from app.services import generation_service

router = APIRouter(prefix="/playground", tags=["playground"])


@router.post("/generate", response_model=GenerateResponse)
def generate(req: GenerateRequest, db: Session = Depends(get_db)):
    return generation_service.generate(db, req)
