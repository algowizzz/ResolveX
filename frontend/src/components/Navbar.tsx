import { LogOut } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export const Navbar = ({ title }: { title: string }) => {
  const { user, logout } = useAuth();
  const displayName = user?.name?.trim() || 'User';
  const initials =
    displayName
      .split(' ')
      .filter(Boolean)
      .map((chunk) => chunk[0])
      .join('')
      .slice(0, 2)
      .toUpperCase() || 'U';

  return (
    <header className="h-16 border-b border-border bg-panel px-5 flex items-center justify-between">
      <div>
        <h1 className="text-base font-bold">{title}</h1>
        <p className="text-xs text-textSecondary">BugFlow Workflow Management</p>
      </div>

      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center text-[10px] font-bold">
          {initials}
        </div>
        <div>
          <div className="text-xs font-semibold">{displayName}</div>
          <div className="text-[10px] text-textSecondary">{user?.role ?? 'REPORTER'}</div>
        </div>
        <button type="button" onClick={logout} className="text-textSecondary hover:text-accent">
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
};
