import { Bug, BugStatus, BugTimeline, Comment, CreateBugPayload } from '../types';
import { normalizeBug, normalizeComment } from '../utils/mappers';
import { http } from './http';

export const bugService = {
  async getVisibleBugs(): Promise<Bug[]> {
    const bugs = await http<Array<Record<string, unknown>>>('/bugs');
    return bugs.map((bug) => normalizeBug(bug));
  },

  async getBugTimeline(bugId: string): Promise<BugTimeline> {
    const timeline = await http<{
      bug: Record<string, unknown>;
      comments: Array<Record<string, unknown>>;
      statusHistory: BugTimeline['statusHistory'];
    }>(`/bugs/${bugId}/timeline`);

    return {
      bug: normalizeBug(timeline.bug),
      comments: timeline.comments.map((item) => normalizeComment(item)),
      statusHistory: timeline.statusHistory
    };
  },

  async createBug(payload: CreateBugPayload): Promise<Bug> {
    const bug = await http<Record<string, unknown>>('/bugs', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    return normalizeBug(bug);
  },

  async assignBug(bugId: string, developerId: string): Promise<Bug> {
    const bug = await http<Record<string, unknown>>(`/bugs/${bugId}/assign`, {
      method: 'PATCH',
      body: JSON.stringify({ developerId })
    });

    return normalizeBug(bug);
  },

  async updateStatus(bugId: string, status: BugStatus): Promise<Bug> {
    const bug = await http<Record<string, unknown>>(`/bugs/${bugId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status })
    });

    return normalizeBug(bug);
  },

  async addComment(bugId: string, text: string): Promise<Comment> {
    const comment = await http<Record<string, unknown>>(`/bugs/${bugId}/comments`, {
      method: 'POST',
      body: JSON.stringify({ text })
    });

    return normalizeComment(comment);
  }
};
