import { NextFunction, Request, Response } from 'express';
import { verifyToken } from '../utils/jwt';
import { AppError } from '../utils/appError';
import { AuthenticatedRequestUser } from '../types/auth';

export interface AuthenticatedRequest extends Request {
  user?: AuthenticatedRequestUser;
}

export const authenticate = (req: AuthenticatedRequest, _res: Response, next: NextFunction): void => {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    throw new AppError('Unauthorized', 401);
  }

  const token = header.replace('Bearer ', '').trim();
  const decoded = verifyToken(token);
  req.user = {
    userId: decoded.userId,
    role: decoded.role,
    email: ''
  };

  next();
};
