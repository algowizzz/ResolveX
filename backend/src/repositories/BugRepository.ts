import { Types } from 'mongoose';
import { BugStatus, Priority, Role } from '../constants/enums';
import { BugModel } from '../models/BugModel';
import { IBugDocument } from '../models/documents/bugDocument';
import { BaseRepository } from './BaseRepository';

export class BugRepository extends BaseRepository<IBugDocument> {
  constructor() {
    super(BugModel);
  }

  public async createBug(payload: {
    title: string;
    description: string;
    priority: Priority;
    createdBy: string;
  }): Promise<IBugDocument> {
    return this.model.create({
      title: payload.title,
      description: payload.description,
      priority: payload.priority,
      status: BugStatus.OPEN,
      createdBy: new Types.ObjectId(payload.createdBy)
    });
  }

  public async assignBug(bugId: string, developerId: string): Promise<IBugDocument | null> {
    return this.model.findByIdAndUpdate(
      bugId,
      { assignedTo: new Types.ObjectId(developerId) },
      { new: true }
    );
  }

  public async updateBugStatus(bugId: string, status: BugStatus): Promise<IBugDocument | null> {
    return this.model.findByIdAndUpdate(bugId, { status }, { new: true });
  }

  public async findForUser(userId: string, role: Role): Promise<IBugDocument[]> {
    if (role === Role.ADMIN) {
      return this.model
        .find()
        .populate('createdBy', 'name email role')
        .populate('assignedTo', 'name email role')
        .sort({ updatedAt: -1 });
    }

    if (role === Role.DEVELOPER) {
      return this.model
        .find({ assignedTo: new Types.ObjectId(userId) })
        .populate('createdBy', 'name email role')
        .populate('assignedTo', 'name email role')
        .sort({ updatedAt: -1 });
    }

    return this.model
      .find({ createdBy: new Types.ObjectId(userId) })
      .populate('createdBy', 'name email role')
      .populate('assignedTo', 'name email role')
      .sort({ updatedAt: -1 });
  }
}
