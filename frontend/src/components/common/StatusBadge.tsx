import { BugStatus } from '../../types';

const styleMap: Record<BugStatus, { background: string; color: string }> = {
  OPEN: { background: 'rgba(231,76,60,.15)', color: '#e74c3c' },
  IN_PROGRESS: { background: 'rgba(243,156,18,.15)', color: '#f39c12' },
  RESOLVED: { background: 'rgba(46,204,113,.15)', color: '#2ecc71' },
  CLOSED: { background: 'rgba(139,143,163,.15)', color: '#8b8fa3' },
  REOPENED: { background: 'rgba(230,126,34,.15)', color: '#e67e22' }
};

export const StatusBadge = ({ status }: { status: BugStatus }) => (
  <span className="badge" style={styleMap[status]}>
    {status.replace('_', ' ')}
  </span>
);
