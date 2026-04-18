export type Role = 'ADMIN' | 'DEVELOPER' | 'REPORTER';

export type BugStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED' | 'CLOSED' | 'REOPENED';

export type Priority = 'HIGH' | 'MEDIUM' | 'LOW';

export interface User {
  id: string;
  name: string;
  email: string;
  role: Role;
}

export interface AuthResponse {
  token: string;
  user: {
    id?: string;
    _id?: string;
    name: string;
    email: string;
    role: Role;
  };
}

export interface Bug {
  id: string;
  title: string;
  description: string;
  status: BugStatus;
  priority: Priority;
  createdBy: User | string;
  assignedTo?: User | string;
  createdAt: string;
  updatedAt: string;
}

export interface Comment {
  id: string;
  bugId: string;
  userId: User | string;
  text: string;
  createdAt: string;
}

export interface BugTimeline {
  bug: Bug;
  comments: Comment[];
  statusHistory: Array<{
    id: string;
    fromStatus: BugStatus | null;
    toStatus: BugStatus;
    changedBy: User | string;
    changedAt: string;
  }>;
}

export interface CreateBugPayload {
  title: string;
  description: string;
  priority: Priority;
}
