import { Search } from 'lucide-react';
import { useBugs } from '../hooks/useBugs';
import { BugTable } from '../components/bugs/BugTable';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '../constants/workflow';
import { useAuth } from '../hooks/useAuth';
import { BugStatus, Priority } from '../types';

export const BugListPage = () => {
  const { user } = useAuth();
  const {
    filteredBugs,
    developers,
    filters,
    setFilters,
    assignBug,
    updateStatus,
    error,
    setError
  } = useBugs();

  return (
    <div className="p-6 fade-in">
      <div className="flex items-center justify-between mb-5">
        <h1 className="text-xl font-bold">Bugs</h1>
      </div>

      {error && (
        <p className="text-sm text-red-400 mb-3">
          {error}{' '}
          <button className="underline" onClick={() => setError(null)}>
            dismiss
          </button>
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3 mb-5">
        <div className="relative flex-1 min-w-[200px] max-w-xs">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-textSecondary" />
          <input
            type="text"
            placeholder="Search bugs..."
            className="w-full pl-9 pr-3 py-2 rounded-lg text-sm"
            value={filters.search}
            onChange={(event) =>
              setFilters((previous) => ({ ...previous, search: event.target.value }))
            }
          />
        </div>

        <select
          className="px-3 py-2 rounded-lg text-sm"
          value={filters.status}
          onChange={(event) =>
            setFilters((previous) => ({
              ...previous,
              status: event.target.value as BugStatus | 'ALL'
            }))
          }
        >
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>

        <select
          className="px-3 py-2 rounded-lg text-sm"
          value={filters.priority}
          onChange={(event) =>
            setFilters((previous) => ({
              ...previous,
              priority: event.target.value as Priority | 'ALL'
            }))
          }
        >
          {PRIORITY_OPTIONS.map((priority) => (
            <option key={priority} value={priority}>
              {priority}
            </option>
          ))}
        </select>
      </div>

      <BugTable
        bugs={filteredBugs}
        isAdmin={user?.role === 'ADMIN'}
        developers={developers}
        onAssign={assignBug}
        onStatusChange={updateStatus}
      />
    </div>
  );
};
