from fastapi import APIRouter, File, HTTPException, UploadFile

from app.schemas.excel import SheetPreviewRequest, SheetPreviewResponse
from app.services.dependencies import get_excel_service

router = APIRouter(tags=["excel"])


@router.post("/upload-excel")
async def upload_excel(file: UploadFile = File(...)):
    service = get_excel_service()

    try:
        payload = await file.read()
        result = service.save_upload(file.filename or "uploaded.xlsx", payload)
        return result
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc


@router.post("/sheet-preview", response_model=SheetPreviewResponse)
async def sheet_preview(request: SheetPreviewRequest):
    service = get_excel_service()

    try:
        data = service.load_preview(request.file_id, request.sheet_name)
        return data
    except FileNotFoundError as exc:
        raise HTTPException(status_code=404, detail=str(exc)) from exc
    except KeyError as exc:
        raise HTTPException(status_code=400, detail=str(exc)) from exc
