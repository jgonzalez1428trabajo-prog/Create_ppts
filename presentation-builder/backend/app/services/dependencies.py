from functools import lru_cache
from pathlib import Path

from app.services.excel_service import ExcelService


@lru_cache(maxsize=1)
def get_excel_service() -> ExcelService:
    uploads_dir = Path(__file__).resolve().parents[2] / "uploads"
    return ExcelService(uploads_dir=uploads_dir)
