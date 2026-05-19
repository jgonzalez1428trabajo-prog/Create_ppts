export interface UploadExcelResponse {
  file_id: string;
  filename: string;
  sheets: string[];
}

export interface SheetPreviewResponse {
  columns: string[];
  rows: Record<string, unknown>[];
}
