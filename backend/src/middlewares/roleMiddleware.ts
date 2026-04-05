import { NextFunction, Response } from 'express';
import { Role } from '../constants/enums';
import { AppError } from '../utils/appError';
import { AuthenticatedRequest } from './authMiddleware';

export const authorize = (...roles: Role[]) => {
  return (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new AppError('Unauthorized', 401);
    }

    if (!roles.includes(req.user.role)) {
      throw new AppError('Forbidden', 403);
    }

    next();
  };
};
