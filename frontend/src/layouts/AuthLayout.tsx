import { Bug } from 'lucide-react';
import { ReactNode } from 'react';

interface AuthLayoutProps {
  subtitle: string;
  children: ReactNode;
}

export const AuthLayout = ({ subtitle, children }: AuthLayoutProps) => (
  <div
    className="h-full w-full flex items-center justify-center p-4"
    style={{ background: 'radial-gradient(ellipse at 30% 20%, rgba(108,92,231,.08) 0%, transparent 50%)' }}
  >
    <div className="w-full max-w-sm fade-in">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 mb-3">
          <div className="w-9 h-9 rounded-lg bg-accent flex items-center justify-center">
            <Bug className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold">BugFlow</span>
        </div>
        <p className="text-textSecondary text-sm">{subtitle}</p>
      </div>
      <div className="bg-panel rounded-xl border border-border p-6 space-y-4">{children}</div>
    </div>
  </div>
);
