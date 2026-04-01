import { Document, Types } from 'mongoose';
import { BugStatus } from '../../constants/enums';

export interface IBugStatusHistoryDocument extends Document<Types.ObjectId> {
  bugId: Types.ObjectId;
  fromStatus: BugStatus | null;
  toStatus: BugStatus;
  changedBy: Types.ObjectId;
  changedAt: Date;
}
