
from fastapi.middleware.cors import CORSMiddleware
from app.api.v1.router import api_router
from app.core.config import settings
from fastapi import FastAPI
def create_app():
    app = FastAPI(title=settings.app_name)
    app.add_middleware(
        CORSMiddleware,
        # Allow any localhost port in dev (Vite may pick 5173/5174/5175...).
        allow_origin_regex=r"http://localhost:\d+",
        allow_credentials=True,
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(api_router, prefix=settings.api_v1_prefix)
    return app

app = create_app()