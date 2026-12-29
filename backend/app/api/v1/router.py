from fastapi import APIRouter

from app.api.v1.endpoints import health, models, playground, providers

api_router = APIRouter()
api_router.include_router(health.router, tags=["health"])
api_router.include_router(providers.router)
api_router.include_router(models.router)
api_router.include_router(playground.router)