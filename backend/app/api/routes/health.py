from fastapi import APIRouter
from app.core.config import settings

router = APIRouter(tags=["health"])


@router.get("/health")
def health():
    db_ok = bool(settings.database_url)
    return {
        "status": "ok",
        "version": settings.app_version,
        "databaseConfigured": db_ok,
        "llmProvider": settings.llm_provider,
    }
