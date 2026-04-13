import { Outlet, useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Sidebar } from '../components/Sidebar';

const titleMap: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/bugs': 'Bugs',
  '/bugs/new': 'Report a Bug',
  '/admin': 'Admin Panel'
};

export const AppLayout = () => {
  const location = useLocation();
  const title = location.pathname.startsWith('/bugs/')
    ? 'Bug Details'
    : (titleMap[location.pathname] ?? 'Dashboard');

  return (
    <div className="h-full w-full flex">
      <Sidebar />
      <div className="flex-1 overflow-auto">
        <Navbar title={title} />
        <Outlet />
      </div>
    </div>
  );
};
