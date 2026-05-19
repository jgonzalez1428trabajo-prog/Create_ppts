import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { UploadPage } from './pages/UploadPage';
import { SlideEditorPage } from './pages/SlideEditorPage';
import { ProjectsPage } from './pages/ProjectsPage';

export default function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/upload" element={<UploadPage />} />
          <Route path="/slides" element={<SlideEditorPage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="*" element={<Navigate to="/upload" replace />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}
