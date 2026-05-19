from __future__ import annotations

from pathlib import Path
from uuid import uuid4

import pandas as pd


class ExcelService:
    def __init__(self, uploads_dir: Path) -> None:
        self.uploads_dir = uploads_dir
        self.uploads_dir.mkdir(parents=True, exist_ok=True)

    def save_upload(self, filename: str, file_bytes: bytes) -> dict:
        if not filename.lower().endswith(".xlsx"):
            raise ValueError("Only .xlsx files are supported")

        file_id = str(uuid4())
        target = self.uploads_dir / f"{file_id}.xlsx"
        target.write_bytes(file_bytes)

        workbook = pd.ExcelFile(target)
        return {
            "file_id": file_id,
            "filename": filename,
            "sheets": workbook.sheet_names,
        }

    def load_preview(self, file_id: str, sheet_name: str, limit: int = 100) -> dict:
        target = self.uploads_dir / f"{file_id}.xlsx"
        if not target.exists():
            raise FileNotFoundError("Uploaded file not found")

        try:
            dataframe = pd.read_excel(target, sheet_name=sheet_name)
        except ValueError as exc:
            raise KeyError(f"Sheet '{sheet_name}' not found") from exc

        dataframe = dataframe.head(limit)
        columns = [str(col) for col in dataframe.columns.tolist()]
        rows = dataframe.fillna("").to_dict(orient="records")

        return {"columns": columns, "rows": rows}
