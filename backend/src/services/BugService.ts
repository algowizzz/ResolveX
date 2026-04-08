import { BugStatus, Priority, Role } from '../constants/enums';
import { UserFactory } from '../models/UserEntities';
import { BugRepository } from '../repositories/BugRepository';
import { BugStatusHistoryRepository } from '../repositories/BugStatusHistoryRepository';
import { CommentRepository } from '../repositories/CommentRepository';
import { UserRepository } from '../repositories/UserRepository';
import { BugStateFactory } from '../states/BugStateFactory';
import { AppError } from '../utils/appError';

export class BugService {
  constructor(
    private readonly bugRepository: BugRepository,
    private readonly userRepository: UserRepository,
    private readonly commentRepository: CommentRepository,
    private readonly bugStatusHistoryRepository: BugStatusHistoryRepository
  ) {}

  public async createBug(payload: {
    reporterId: string;
    title: string;
    description: string;
    priority: Priority;
  }): Promise<unknown> {
    if (!payload.title?.trim() || !payload.description?.trim()) {
      throw new AppError('Title and description are required', 400);
    }

    const creator = await this.userRepository.findById(payload.reporterId);
    if (!creator) {
      throw new AppError('Reporter not found', 404);
    }

    const bug = await this.bugRepository.createBug({
      title: payload.title,
      description: payload.description,
      priority: payload.priority,
      createdBy: payload.reporterId
    });

    await this.bugStatusHistoryRepository.recordTransition({
      bugId: bug.id,
      fromStatus: null,
      toStatus: BugStatus.OPEN,
      changedBy: payload.reporterId
    });

    return bug;
  }

  public async assignBug(payload: {
    adminId: string;
    bugId: string;
    developerId: string;
  }): Promise<unknown> {
    if (!payload.developerId?.trim()) {
      throw new AppError('developerId is required', 400);
    }

    const admin = await this.userRepository.findById(payload.adminId);
    if (!admin) {
      throw new AppError('Admin not found', 404);
    }

    const adminEntity = UserFactory.createUserEntity({
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role
    });

    if (!adminEntity.canAssignBug()) {
      throw new AppError('Only admin can assign bugs', 403);
    }

    const developer = await this.userRepository.findById(payload.developerId);
    if (!developer || developer.role !== Role.DEVELOPER) {
      throw new AppError('Assignee must be a developer', 400);
    }

    const bug = await this.bugRepository.findById(payload.bugId);
    if (!bug) {
      throw new AppError('Bug not found', 404);
    }

    const assigned = await this.bugRepository.assignBug(payload.bugId, payload.developerId);
    if (!assigned) {
      throw new AppError('Failed to assign bug', 500);
    }

    return assigned;
  }

  public async updateStatus(payload: {
    actorId: string;
    actorRole: Role;
    bugId: string;
    nextStatus: BugStatus;
  }): Promise<unknown> {
    if (!Object.values(BugStatus).includes(payload.nextStatus)) {
      throw new AppError('Invalid target status', 400);
    }

    const bug = await this.bugRepository.findById(payload.bugId);
    if (!bug) {
      throw new AppError('Bug not found', 404);
    }

    const actor = await this.userRepository.findById(payload.actorId);
    if (!actor) {
      throw new AppError('User not found', 404);
    }

    const actorEntity = UserFactory.createUserEntity({
      id: actor.id,
      name: actor.name,
      email: actor.email,
      role: actor.role
    });

    if (!actorEntity.canUpdateStatus()) {
      throw new AppError('You are not allowed to update status', 403);
    }

    if (payload.actorRole === Role.DEVELOPER) {
      if (!bug.assignedTo || bug.assignedTo.toString() !== payload.actorId) {
        throw new AppError('Developers can only update assigned bugs', 403);
      }
    }

    const state = BugStateFactory.fromStatus(bug.status);
    if (!state.canTransitionTo(payload.nextStatus)) {
      throw new AppError(
        `Invalid status transition from ${bug.status} to ${payload.nextStatus}`,
        400
      );
    }

    const updated = await this.bugRepository.updateBugStatus(payload.bugId, payload.nextStatus);
    if (!updated) {
      throw new AppError('Failed to update bug status', 500);
    }

    await this.bugStatusHistoryRepository.recordTransition({
      bugId: payload.bugId,
      fromStatus: bug.status,
      toStatus: payload.nextStatus,
      changedBy: payload.actorId
    });

    return updated;
  }

  public async addComment(payload: {
    actorId: string;
    actorRole: Role;
    bugId: string;
    text: string;
  }): Promise<unknown> {
    if (!payload.text?.trim()) {
      throw new AppError('Comment text is required', 400);
    }

    const bug = await this.bugRepository.findById(payload.bugId);
    if (!bug) {
      throw new AppError('Bug not found', 404);
    }

    if (payload.actorRole === Role.REPORTER && bug.createdBy.toString() !== payload.actorId) {
      throw new AppError('Reporter can comment only on self-reported bugs', 403);
    }

    if (payload.actorRole === Role.DEVELOPER) {
      if (!bug.assignedTo || bug.assignedTo.toString() !== payload.actorId) {
        throw new AppError('Developer can comment only on assigned bugs', 403);
      }
    }

    return this.commentRepository.createComment({
      bugId: payload.bugId,
      userId: payload.actorId,
      text: payload.text
    });
  }

  public async getBugsForUser(payload: { userId: string; role: Role }): Promise<unknown> {
    return this.bugRepository.findForUser(payload.userId, payload.role);
  }

  public async getBugTimeline(payload: {
    bugId: string;
    actorId: string;
    actorRole: Role;
  }): Promise<unknown> {
    const { bugId, actorId, actorRole } = payload;
    const bug = await this.bugRepository.findById(bugId);
    if (!bug) {
      throw new AppError('Bug not found', 404);
    }

    if (actorRole === Role.REPORTER && bug.createdBy.toString() !== actorId) {
      throw new AppError('Reporter can view timeline only for self-reported bugs', 403);
    }

    if (actorRole === Role.DEVELOPER) {
      if (!bug.assignedTo || bug.assignedTo.toString() !== actorId) {
        throw new AppError('Developer can view timeline only for assigned bugs', 403);
      }
    }

    const [comments, history] = await Promise.all([
      this.commentRepository.findByBugId(bugId),
      this.bugStatusHistoryRepository.findByBugId(bugId)
    ]);

    return {
      bug,
      comments,
      statusHistory: history
    };
  }
}
// minor fix
