import { Types } from 'mongoose';
import { CommentModel } from '../models/CommentModel';
import { ICommentDocument } from '../models/documents/commentDocument';
import { BaseRepository } from './BaseRepository';

export class CommentRepository extends BaseRepository<ICommentDocument> {
  constructor() {
    super(CommentModel);
  }

  public async createComment(payload: {
    bugId: string;
    userId: string;
    text: string;
  }): Promise<ICommentDocument> {
    return this.model.create({
      bugId: new Types.ObjectId(payload.bugId),
      userId: new Types.ObjectId(payload.userId),
      text: payload.text
    });
  }

  public async findByBugId(bugId: string): Promise<ICommentDocument[]> {
    return this.model
      .find({ bugId: new Types.ObjectId(bugId) })
      .populate('userId', 'name email role')
      .sort({ createdAt: 1 });
  }
}
