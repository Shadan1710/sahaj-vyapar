from fastapi import APIRouter
from app.core.scheme_config import scheme_public_dict

router = APIRouter(prefix="/config", tags=["config"])


@router.get("/scheme")
def get_scheme_config():
    return scheme_public_dict()
