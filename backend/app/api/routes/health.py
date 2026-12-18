"""Health check endpoint."""

from fastapi import APIRouter

from app.core.config import get_settings

router = APIRouter(tags=["Health"])


@router.get("/health", summary="Health check")
async def health_check() -> dict[str, str]:
    """Return service health status and application name."""
    settings = get_settings()
    return {
        "status": "ok",
        "project": settings.APP_NAME,
    }
