import { PropsWithChildren } from 'react';
import { Sidebar } from '../components/Sidebar';

export function MainLayout({ children }: PropsWithChildren) {
  return (
    <div className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto flex max-w-7xl gap-4 p-4">
        <Sidebar />
        <main className="flex-1 rounded-xl bg-white p-6 shadow">{children}</main>
      </div>
    </div>
  );
}
