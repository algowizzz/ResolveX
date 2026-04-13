import { Bug, LayoutDashboard, List, PlusCircle, Shield } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const baseNav = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/bugs', icon: List, label: 'Bugs' },
  { to: '/bugs/new', icon: PlusCircle, label: 'New Bug' }
];

export const Sidebar = () => {
  const { user } = useAuth();

  const items =
    user?.role === 'ADMIN'
      ? [...baseNav, { to: '/admin', icon: Shield, label: 'Admin' }]
      : baseNav;

  return (
    <aside className="w-56 h-full bg-panel border-r border-border flex flex-col shrink-0">
      <div className="p-4 flex items-center gap-2.5 border-b border-border">
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center shrink-0">
          <Bug className="w-4 h-4 text-white" />
        </div>
        <span className="font-bold text-sm">BugFlow</span>
      </div>

      <nav className="flex-1 p-2 space-y-0.5">
        {items.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }: { isActive: boolean }) =>
              `sidebar-item w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm ${
                isActive ? 'active text-accent' : 'text-textSecondary'
              }`
            }
          >
            <Icon className="w-4 h-4" />
            {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};
