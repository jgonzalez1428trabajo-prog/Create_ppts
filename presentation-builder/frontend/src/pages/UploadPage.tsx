import { UploadExcel } from '../components/UploadExcel';

export function UploadPage() {
  return (
    <section>
      <h2 className="text-xl font-semibold">Upload Excel</h2>
      <p className="mt-2 text-sm text-slate-600">Upload a workbook and preview sheets with AG Grid.</p>
      <div className="mt-6">
        <UploadExcel />
      </div>
    </section>
  );
}
