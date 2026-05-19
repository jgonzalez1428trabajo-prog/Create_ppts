import { useMemo, useState } from 'react';
import { AgGridReact } from 'ag-grid-react';
import { ColDef } from 'ag-grid-community';
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-quartz.css';
import { fetchSheetPreview, uploadExcel } from '../services/excelService';
import { useWorkbookStore } from '../store/useWorkbookStore';

export function UploadExcel() {
  const { upload, selectedSheet, preview, setUpload, setSelectedSheet, setPreview } = useWorkbookStore();
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string>();

  const columnDefs = useMemo<ColDef[]>(
    () => (preview?.columns ?? []).map((column) => ({ field: column, sortable: true, filter: true })),
    [preview]
  );

  async function handleUpload(file?: File) {
    if (!file) return;
    setError(undefined);
    try {
      const data = await uploadExcel(file, setProgress);
      setUpload(data);
      if (data.sheets.length > 0) {
        const firstSheet = data.sheets[0];
        const sheetPreview = await fetchSheetPreview(data.file_id, firstSheet);
        setPreview(sheetPreview);
      }
    } catch {
      setError('Upload failed. Please verify the file and try again.');
    }
  }

  async function handleSheetChange(sheetName: string) {
    if (!upload) return;
    setSelectedSheet(sheetName);
    const sheetPreview = await fetchSheetPreview(upload.file_id, sheetName);
    setPreview(sheetPreview);
  }

  return (
    <div className="space-y-4">
      <label className="block rounded border-2 border-dashed border-slate-300 p-8 text-center">
        <input
          className="hidden"
          type="file"
          accept=".xlsx"
          onChange={(event) => void handleUpload(event.target.files?.[0])}
        />
        <span className="text-sm text-slate-600">Click to upload an Excel file (.xlsx)</span>
      </label>

      {progress > 0 && <p className="text-sm">Upload progress: {progress}%</p>}
      {error && <p className="text-sm text-red-600">{error}</p>}

      {upload && (
        <div className="space-y-3">
          <p className="text-sm">Uploaded: {upload.filename}</p>
          <select
            className="rounded border px-3 py-2"
            value={selectedSheet}
            onChange={(event) => void handleSheetChange(event.target.value)}
          >
            {upload.sheets.map((sheet) => (
              <option key={sheet} value={sheet}>
                {sheet}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="ag-theme-quartz" style={{ height: 400 }}>
        <AgGridReact rowData={preview?.rows ?? []} columnDefs={columnDefs} />
      </div>
    </div>
  );
}
