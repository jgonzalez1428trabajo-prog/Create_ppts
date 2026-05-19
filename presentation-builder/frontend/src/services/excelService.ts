import axios from 'axios';
import type { SheetPreviewResponse, UploadExcelResponse } from '../types/excel';

const api = axios.create({
  baseURL: 'http://localhost:8000/api'
});

export async function uploadExcel(file: File, onProgress?: (percent: number) => void): Promise<UploadExcelResponse> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await api.post<UploadExcelResponse>('/upload-excel', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    onUploadProgress: (event) => {
      if (!event.total || !onProgress) return;
      onProgress(Math.round((event.loaded * 100) / event.total));
    }
  });

  return response.data;
}

export async function fetchSheetPreview(fileId: string, sheetName: string): Promise<SheetPreviewResponse> {
  const response = await api.post<SheetPreviewResponse>('/sheet-preview', {
    file_id: fileId,
    sheet_name: sheetName
  });

  return response.data;
}
