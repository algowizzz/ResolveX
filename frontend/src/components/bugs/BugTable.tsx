import { Link } from 'react-router-dom';
import { Bug, BugStatus, User } from '../../types';
import { PriorityBadge } from '../common/PriorityBadge';
import { StatusBadge } from '../common/StatusBadge';

interface BugTableProps {
  bugs: Bug[];
  isAdmin: boolean;
  developers: User[];
  onAssign: (bugId: string, developerId: string) => Promise<void>;
  onStatusChange: (bugId: string, status: BugStatus) => Promise<void>;
}

const statusActions: BugStatus[] = ['IN_PROGRESS', 'RESOLVED', 'CLOSED', 'REOPENED'];

export const BugTable = ({
  bugs,
  isAdmin,
  developers,
  onAssign,
  onStatusChange
}: BugTableProps) => {
  if (!bugs.length) {
    return (
      <div className="bg-panel rounded-xl border border-border p-10 text-center text-sm text-textSecondary">
        No bugs match your filters.
      </div>
    );
  }

  return (
    <div className="bg-panel rounded-xl border border-border overflow-hidden">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-border text-xs text-textSecondary">
            <th className="text-left px-5 py-3 font-medium">ID</th>
            <th className="text-left px-5 py-3 font-medium">Title</th>
            <th className="text-left px-5 py-3 font-medium">Status</th>
            <th className="text-left px-5 py-3 font-medium">Priority</th>
            <th className="text-left px-5 py-3 font-medium">Assignee</th>
            <th className="text-left px-5 py-3 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {bugs.map((bug) => {
            const assignedUser = typeof bug.assignedTo === 'string' ? null : bug.assignedTo;

            return (
              <tr key={bug.id} className="hover:bg-card/50 transition align-top">
                <td className="px-5 py-3 font-mono text-xs text-textSecondary">
                  <Link to={`/bugs/${bug.id}`} className="hover:text-accent">
                    {bug.id}
                  </Link>
                </td>
                <td className="px-5 py-3 font-medium">
                  <Link to={`/bugs/${bug.id}`} className="hover:text-accent">
                    {bug.title}
                  </Link>
                </td>
                <td className="px-5 py-3">
                  <StatusBadge status={bug.status} />
                </td>
                <td className="px-5 py-3">
                  <PriorityBadge priority={bug.priority} />
                </td>
                <td className="px-5 py-3 text-textSecondary">{assignedUser?.name ?? 'Unassigned'}</td>
                <td className="px-5 py-3">
                  <div className="space-y-2">
                    {isAdmin && developers.length > 0 && (
                      <select
                        defaultValue=""
                        onChange={(event) => {
                          if (event.target.value) {
                            void onAssign(bug.id, event.target.value);
                          }
                        }}
                        className="px-2 py-1.5 rounded-md text-xs"
                      >
                        <option value="" disabled>
                          Assign developer
                        </option>
                        {developers.map((developer) => (
                          <option key={developer.id} value={developer.id}>
                            {developer.name}
                          </option>
                        ))}
                      </select>
                    )}

                    <div className="flex flex-wrap gap-1.5">
                      {statusActions.map((status) => (
                        <button
                          key={status}
                          type="button"
                          onClick={() => void onStatusChange(bug.id, status)}
                          className="px-2 py-1 rounded-md bg-card hover:bg-border text-xs"
                        >
                          {status.replace('_', ' ')}
                        </button>
                      ))}
                    </div>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};
