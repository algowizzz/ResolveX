import { Types } from 'mongoose';
import { BugStatus } from '../constants/enums';
import { BugStatusHistoryModel } from '../models/BugStatusHistoryModel';
import { IBugStatusHistoryDocument } from '../models/documents/statusHistoryDocument';
import { BaseRepository } from './BaseRepository';

export class BugStatusHistoryRepository extends BaseRepository<IBugStatusHistoryDocument> {
  constructor() {
    super(BugStatusHistoryModel);
  }

  public async recordTransition(payload: {
    bugId: string;
    fromStatus: BugStatus | null;
    toStatus: BugStatus;
    changedBy: string;
  }): Promise<IBugStatusHistoryDocument> {
    return this.model.create({
      bugId: new Types.ObjectId(payload.bugId),
      fromStatus: payload.fromStatus,
      toStatus: payload.toStatus,
      changedBy: new Types.ObjectId(payload.changedBy),
      changedAt: new Date()
    });
  }

  public async findByBugId(bugId: string): Promise<IBugStatusHistoryDocument[]> {
    return this.model
      .find({ bugId: new Types.ObjectId(bugId) })
      .populate('changedBy', 'name email role')
      .sort({ changedAt: 1 });
  }
}
