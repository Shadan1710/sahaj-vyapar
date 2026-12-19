import json
from pathlib import Path

from fastapi import APIRouter

router = APIRouter(tags=["categories"])

DATA_PATH = Path(__file__).resolve().parents[2] / "data" / "categories.json"


@router.get("/categories")
def list_categories():
    if DATA_PATH.exists():
        with open(DATA_PATH, encoding="utf-8") as f:
            items = json.load(f)
    else:
        items = []
    return {"categories": items}
