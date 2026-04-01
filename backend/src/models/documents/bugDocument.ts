import { Document, Types } from 'mongoose';
import { BugStatus, Priority } from '../../constants/enums';

export interface IBugDocument extends Document<Types.ObjectId> {
  title: string;
  description: string;
  status: BugStatus;
  priority: Priority;
  createdBy: Types.ObjectId;
  assignedTo?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}
