import { Schema, model } from 'mongoose';
import { BugStatus, Priority } from '../constants/enums';
import { IBugDocument } from './documents/bugDocument';

const bugSchema = new Schema<IBugDocument>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: Object.values(BugStatus),
      default: BugStatus.OPEN,
      required: true
    },
    priority: {
      type: String,
      enum: Object.values(Priority),
      required: true
    },
    createdBy: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    assignedTo: { type: Schema.Types.ObjectId, ref: 'User' }
  },
  { timestamps: true }
);

export const BugModel = model<IBugDocument>('Bug', bugSchema);
