import { Document, Types } from 'mongoose';

export interface ICommentDocument extends Document<Types.ObjectId> {
  bugId: Types.ObjectId;
  userId: Types.ObjectId;
  text: string;
  createdAt: Date;
  updatedAt: Date;
}
