import { create } from 'zustand';
import type { SheetPreviewResponse, UploadExcelResponse } from '../types/excel';

interface WorkbookState {
  upload?: UploadExcelResponse;
  selectedSheet?: string;
  preview?: SheetPreviewResponse;
  setUpload: (payload: UploadExcelResponse) => void;
  setSelectedSheet: (sheet: string) => void;
  setPreview: (preview: SheetPreviewResponse) => void;
}

export const useWorkbookStore = create<WorkbookState>((set) => ({
  setUpload: (payload) => set({ upload: payload, selectedSheet: payload.sheets[0] }),
  setSelectedSheet: (sheet) => set({ selectedSheet: sheet }),
  setPreview: (preview) => set({ preview })
}));
