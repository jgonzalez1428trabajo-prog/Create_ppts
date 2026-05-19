import { NavLink } from 'react-router-dom';

const links = [
  { to: '/upload', label: 'Upload Excel' },
  { to: '/slides', label: 'Slide Editor' },
  { to: '/projects', label: 'Projects' }
];

export function Sidebar() {
  return (
    <aside className="w-64 rounded-xl bg-slate-900 p-4 text-white shadow">
      <h1 className="mb-4 text-lg font-semibold">Presentation Builder</h1>
      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `rounded px-3 py-2 ${isActive ? 'bg-indigo-500' : 'bg-slate-800 hover:bg-slate-700'}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
