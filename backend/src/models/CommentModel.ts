import { Schema, model } from 'mongoose';
import { ICommentDocument } from './documents/commentDocument';

const commentSchema = new Schema<ICommentDocument>(
  {
    bugId: { type: Schema.Types.ObjectId, ref: 'Bug', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    text: { type: String, required: true, trim: true }
  },
  { timestamps: true }
);

export const CommentModel = model<ICommentDocument>('Comment', commentSchema);
