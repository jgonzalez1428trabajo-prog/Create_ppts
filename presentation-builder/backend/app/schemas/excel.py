from pydantic import BaseModel


class SheetPreviewRequest(BaseModel):
    file_id: str
    sheet_name: str


class SheetPreviewResponse(BaseModel):
    columns: list[str]
    rows: list[dict]
