import { Schema, model } from 'mongoose';
import { BugStatus } from '../constants/enums';
import { IBugStatusHistoryDocument } from './documents/statusHistoryDocument';

const bugStatusHistorySchema = new Schema<IBugStatusHistoryDocument>(
  {
    bugId: { type: Schema.Types.ObjectId, ref: 'Bug', required: true },
    fromStatus: {
      type: String,
      enum: [...Object.values(BugStatus), null],
      default: null
    },
    toStatus: { type: String, enum: Object.values(BugStatus), required: true },
    changedBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    changedAt: { type: Date, default: Date.now }
  },
  { timestamps: false }
);

export const BugStatusHistoryModel = model<IBugStatusHistoryDocument>(
  'BugStatusHistory',
  bugStatusHistorySchema
);
