import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Clock, Flag, User as UserIcon } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { BugStatus, BugTimeline } from '../types';
import { bugService } from '../services/bugService';
import { STATUS_TRANSITIONS } from '../constants/workflow';
import { StatusBadge } from '../components/common/StatusBadge';
import { PriorityBadge } from '../components/common/PriorityBadge';
import { BugCommentThread } from '../components/bugs/BugCommentThread';

export const BugDetailPage = () => {
  const { bugId = '' } = useParams();
  const [timeline, setTimeline] = useState<BugTimeline | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [updatingStatus, setUpdatingStatus] = useState(false);
  const [submittingComment, setSubmittingComment] = useState(false);

  const loadTimeline = async (): Promise<void> => {
    setError(null);

    try {
      const result = await bugService.getBugTimeline(bugId);
      setTimeline(result);
    } catch (requestError) {
      setError((requestError as Error).message);
    }
  };

  useEffect(() => {
    void loadTimeline();
  }, [bugId]);

  const nextStates = useMemo(() => {
    if (!timeline) {
      return [];
    }

    return STATUS_TRANSITIONS[timeline.bug.status] ?? [];
  }, [timeline]);

  const handleStatusUpdate = async (status: BugStatus): Promise<void> => {
    if (!timeline) {
      return;
    }

    setUpdatingStatus(true);
    setError(null);
    try {
      await bugService.updateStatus(timeline.bug.id, status);
      await loadTimeline();
    } catch (requestError) {
      setError((requestError as Error).message);
    } finally {
      setUpdatingStatus(false);
    }
  };

  const handleCommentSubmit = async (text: string): Promise<void> => {
    setSubmittingComment(true);
    setError(null);
    try {
      await bugService.addComment(bugId, text);
      await loadTimeline();
    } catch (requestError) {
      setError((requestError as Error).message);
    } finally {
      setSubmittingComment(false);
    }
  };

  if (error) {
    return <p className="p-6 text-red-400 text-sm">{error}</p>;
  }

  if (!timeline) {
    return <p className="p-6 text-textSecondary text-sm">Loading bug...</p>;
  }

  const reporter = typeof timeline.bug.createdBy === 'string' ? null : timeline.bug.createdBy;
  const assignee = typeof timeline.bug.assignedTo === 'string' ? null : timeline.bug.assignedTo;

  return (
    <div className="p-6 fade-in max-w-3xl">
      <Link to="/bugs" className="flex items-center gap-1.5 text-sm text-textSecondary hover:text-accent mb-4 transition">
        <ArrowLeft className="w-4 h-4" />
        Back to Bugs
      </Link>

      <div className="bg-panel rounded-xl border border-border">
        <div className="p-5 border-b border-border">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <span className="text-xs font-mono text-textSecondary">{timeline.bug.id}</span>
              <h1 className="text-lg font-bold mt-0.5">{timeline.bug.title}</h1>
            </div>
            <StatusBadge status={timeline.bug.status} />
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-textSecondary">
            <PriorityBadge priority={timeline.bug.priority} />
            <span className="flex items-center gap-1.5">
              <UserIcon className="w-3.5 h-3.5" />
              {assignee?.name ?? 'Unassigned'}
            </span>
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5" />
              {new Date(timeline.bug.createdAt).toLocaleString()}
            </span>
            <span className="flex items-center gap-1.5">
              <Flag className="w-3.5 h-3.5" />
              Reported by {reporter?.name ?? 'Reporter'}
            </span>
          </div>
        </div>

        <div className="p-5 border-b border-border">
          <p className="text-sm text-textSecondary leading-relaxed">{timeline.bug.description}</p>
          {nextStates.length > 0 && (
            <div className="flex gap-2 mt-4 flex-wrap">
              {nextStates.map((state) => (
                <button
                  type="button"
                  key={state}
                  className="px-3.5 py-1.5 rounded-lg text-xs font-semibold transition bg-card hover:bg-border"
                  disabled={updatingStatus}
                  onClick={() => void handleStatusUpdate(state)}
                >
                  Move to {state.replace('_', ' ')}
                </button>
              ))}
            </div>
          )}
        </div>

        <div className={submittingComment ? 'opacity-70 pointer-events-none' : ''}>
          <BugCommentThread comments={timeline.comments} onSubmit={handleCommentSubmit} />
        </div>
      </div>
    </div>
  );
};
