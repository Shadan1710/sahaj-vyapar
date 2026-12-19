from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.core.config import settings
from app.core.errors import AppError, app_error_handler, http_exception_handler, unhandled_exception_handler
from app.core.logging import setup_logging
from app.api.routes import health, config, categories, finance
from fastapi import HTTPException

setup_logging(settings.log_level)

app = FastAPI(
    title="Sahaj Vyapar API",
    version=settings.app_version,
    description="Business advisor for rural entrepreneurs in India",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.add_exception_handler(AppError, app_error_handler)
app.add_exception_handler(HTTPException, http_exception_handler)
app.add_exception_handler(Exception, unhandled_exception_handler)

app.include_router(health.router, prefix="/api")
app.include_router(config.router, prefix="/api")
app.include_router(categories.router, prefix="/api")
app.include_router(finance.router, prefix="/api")


@app.get("/")
def root():
    return {"name": "Sahaj Vyapar API", "docs": "/docs", "health": "/api/health"}
