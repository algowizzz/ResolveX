import { NextFunction, Response } from 'express';
import { BugStatus, Priority } from '../constants/enums';
import { AuthenticatedRequest } from '../middlewares/authMiddleware';
import { BugService } from '../services/BugService';
import { AppError } from '../utils/appError';

export class BugController {
  constructor(private readonly bugService: BugService) {}

  public createBug = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (!req.user) {
        throw new AppError('Unauthorized', 401);
      }

      const { title, description, priority } = req.body as {
        title: string;
        description: string;
        priority: Priority;
      };

      const bug = await this.bugService.createBug({
        reporterId: req.user.userId,
        title,
        description,
        priority
      });

      res.status(201).json(bug);
    } catch (error) {
      next(error);
    }
  };

  public assignBug = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (!req.user) {
        throw new AppError('Unauthorized', 401);
      }

      const { developerId } = req.body as { developerId: string };
      const bug = await this.bugService.assignBug({
        adminId: req.user.userId,
        bugId: req.params.id,
        developerId
      });

      res.status(200).json(bug);
    } catch (error) {
      next(error);
    }
  };

  public updateStatus = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (!req.user) {
        throw new AppError('Unauthorized', 401);
      }

      const { status } = req.body as { status: BugStatus };
      const bug = await this.bugService.updateStatus({
        actorId: req.user.userId,
        actorRole: req.user.role,
        bugId: req.params.id,
        nextStatus: status
      });

      res.status(200).json(bug);
    } catch (error) {
      next(error);
    }
  };

  public addComment = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (!req.user) {
        throw new AppError('Unauthorized', 401);
      }

      const { text } = req.body as { text: string };
      const comment = await this.bugService.addComment({
        actorId: req.user.userId,
        actorRole: req.user.role,
        bugId: req.params.id,
        text
      });

      res.status(201).json(comment);
    } catch (error) {
      next(error);
    }
  };

  public getMyBugs = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (!req.user) {
        throw new AppError('Unauthorized', 401);
      }

      const bugs = await this.bugService.getBugsForUser({
        userId: req.user.userId,
        role: req.user.role
      });

      res.status(200).json(bugs);
    } catch (error) {
      next(error);
    }
  };

  public getBugTimeline = async (
    req: AuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      if (!req.user) {
        throw new AppError('Unauthorized', 401);
      }

      const timeline = await this.bugService.getBugTimeline({
        bugId: req.params.id,
        actorId: req.user.userId,
        actorRole: req.user.role
      });
      res.status(200).json(timeline);
    } catch (error) {
      next(error);
    }
  };
}
