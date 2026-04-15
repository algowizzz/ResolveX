import { FormEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBugs } from '../hooks/useBugs';
import { Priority } from '../types';

export const CreateBugPage = () => {
  const navigate = useNavigate();
  const { createBug, error, setError } = useBugs();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('MEDIUM');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent): Promise<void> => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      await createBug({ title, description, priority });
      navigate('/bugs');
    } catch (requestError) {
      setError((requestError as Error).message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 fade-in max-w-2xl">
      <div className="mb-5">
        <h1 className="text-xl font-bold">Report a Bug</h1>
        <p className="text-sm text-textSecondary mt-0.5">Fill in the details below</p>
      </div>

      <form className="bg-panel rounded-xl border border-border p-6 space-y-5" onSubmit={handleSubmit}>
        {error && <p className="text-sm text-red-400">{error}</p>}

        <div>
          <label className="block text-xs font-medium text-textSecondary mb-1.5">Title</label>
          <input
            type="text"
            className="w-full px-3 py-2.5 rounded-lg text-sm"
            placeholder="Brief summary of the issue"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-textSecondary mb-1.5">Description</label>
          <textarea
            rows={4}
            className="w-full px-3 py-2.5 rounded-lg text-sm resize-none"
            placeholder="Steps to reproduce, expected vs actual behavior..."
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            required
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-textSecondary mb-1.5">Priority</label>
          <select
            className="w-full px-3 py-2.5 rounded-lg text-sm"
            value={priority}
            onChange={(event) => setPriority(event.target.value as Priority)}
          >
            <option value="HIGH">HIGH</option>
            <option value="MEDIUM">MEDIUM</option>
            <option value="LOW">LOW</option>
          </select>
        </div>

        <div className="flex gap-3 pt-2">
          <button
            disabled={submitting}
            className="px-5 py-2.5 rounded-lg bg-accent hover:bg-accentHover text-white text-sm font-semibold transition"
          >
            {submitting ? 'Submitting...' : 'Submit Bug'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/bugs')}
            className="px-5 py-2.5 rounded-lg bg-card hover:bg-border text-textSecondary text-sm font-medium transition"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};
