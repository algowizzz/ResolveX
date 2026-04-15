import { AlertCircle, Bug, CheckCircle, Loader } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useBugs } from '../hooks/useBugs';
import { PriorityBadge } from '../components/common/PriorityBadge';
import { StatusBadge } from '../components/common/StatusBadge';

export const DashboardPage = () => {
  const { bugs, loading } = useBugs();

  const counts = {
    total: bugs.length,
    open: bugs.filter((item) => item.status === 'OPEN').length,
    progress: bugs.filter((item) => item.status === 'IN_PROGRESS').length,
    resolved: bugs.filter((item) => item.status === 'RESOLVED').length
  };

  const cards = [
    {
      label: 'Total Bugs',
      value: counts.total,
      icon: Bug,
      color: '#6c5ce7',
      background: 'rgba(108,92,231,.12)'
    },
    {
      label: 'Open',
      value: counts.open,
      icon: AlertCircle,
      color: '#e74c3c',
      background: 'rgba(231,76,60,.12)'
    },
    {
      label: 'In Progress',
      value: counts.progress,
      icon: Loader,
      color: '#f39c12',
      background: 'rgba(243,156,18,.12)'
    },
    {
      label: 'Resolved',
      value: counts.resolved,
      icon: CheckCircle,
      color: '#2ecc71',
      background: 'rgba(46,204,113,.12)'
    }
  ];

  const recent = bugs.slice(0, 4);

  return (
    <div className="p-6 fade-in">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {cards.map((card) => {
          const Icon = card.icon;

          return (
            <div className="bg-panel rounded-xl border border-border p-4" key={card.label}>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-medium text-textSecondary">{card.label}</span>
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: card.background }}
                >
                  <Icon className="w-4 h-4" style={{ color: card.color }} />
                </div>
              </div>
              <div className="text-2xl font-bold">{card.value}</div>
            </div>
          );
        })}
      </div>

      <div className="bg-panel rounded-xl border border-border">
        <div className="px-5 py-3.5 border-b border-border flex items-center justify-between">
          <h2 className="text-sm font-semibold">Recent Activity</h2>
          <Link to="/bugs" className="text-xs text-accent hover:underline">
            View all
          </Link>
        </div>

        <div className="divide-y divide-border">
          {loading && <p className="text-sm text-textSecondary p-5">Loading...</p>}
          {recent.map((bug) => (
            <Link
              to={`/bugs/${bug.id}`}
              key={bug.id}
              className="w-full flex items-center gap-4 px-5 py-3 hover:bg-card/50 transition text-left"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-textSecondary">{bug.id}</span>
                  <span className="text-sm font-medium truncate">{bug.title}</span>
                </div>
              </div>
              <StatusBadge status={bug.status} />
              <PriorityBadge priority={bug.priority} />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};
