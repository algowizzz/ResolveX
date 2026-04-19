import { FormEvent, useState } from 'react';
import { MessageCircle, Send } from 'lucide-react';
import { Comment } from '../../types';

interface BugCommentThreadProps {
  comments: Comment[];
  onSubmit: (text: string) => Promise<void>;
}

export const BugCommentThread = ({ comments, onSubmit }: BugCommentThreadProps) => {
  const [draft, setDraft] = useState('');

  const handleSubmit = async (event: FormEvent): Promise<void> => {
    event.preventDefault();

    const text = draft.trim();
    if (!text) {
      return;
    }

    await onSubmit(text);
    setDraft('');
  };

  return (
    <section className="p-5">
      <h3 className="text-sm font-semibold mb-4 flex items-center gap-2">
        <MessageCircle className="w-4 h-4 text-textSecondary" />
        Comments ({comments.length})
      </h3>

      <div className="space-y-3 mb-4">
        {comments.length ? (
          comments.map((comment) => {
            const user = typeof comment.userId === 'string' ? null : comment.userId;

            return (
              <div className="flex gap-3" key={comment.id}>
                <div className="w-7 h-7 rounded-full bg-accent/20 text-accent flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                  {user?.name
                    ?.split(' ')
                    .map((chunk) => chunk[0])
                    .join('')
                    .slice(0, 2) ?? 'U'}
                </div>
                <div className="flex-1 bg-card rounded-lg p-3">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold">{user?.name ?? 'User'}</span>
                    <span className="text-[10px] text-textSecondary">
                      {new Date(comment.createdAt).toLocaleString()}
                    </span>
                  </div>
                  <p className="text-sm text-textSecondary">{comment.text}</p>
                </div>
              </div>
            );
          })
        ) : (
          <p className="text-sm text-textSecondary text-center py-4">No comments yet</p>
        )}
      </div>

      <form className="flex gap-2" onSubmit={handleSubmit}>
        <input
          type="text"
          className="flex-1 px-3 py-2 rounded-lg text-sm"
          placeholder="Write a comment..."
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <button
          type="submit"
          className="px-4 py-2 rounded-lg bg-accent hover:bg-accentHover text-white text-sm font-medium transition flex items-center gap-1.5"
        >
          <Send className="w-3.5 h-3.5" />
          Send
        </button>
      </form>
    </section>
  );
};
