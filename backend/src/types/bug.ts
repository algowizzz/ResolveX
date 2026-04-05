import { BugStatus, Priority } from '../constants/enums';

export interface IBug {
  id: string;
  title: string;
  description: string;
  status: BugStatus;
  priority: Priority;
  createdBy: string;
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface IBugStatusHistory {
  id: string;
  bugId: string;
  fromStatus: BugStatus | null;
  toStatus: BugStatus;
  changedBy: string;
  changedAt: Date;
}
