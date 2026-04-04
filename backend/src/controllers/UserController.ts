import { NextFunction, Request, Response } from 'express';
import { Role } from '../constants/enums';
import { UserService } from '../services/UserService';

export class UserController {
  constructor(private readonly userService: UserService) {}

  public listUsers = async (_req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const users = await this.userService.listUsers();
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  };

  public createUser = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { name, email, password, role } = req.body as {
        name: string;
        email: string;
        password: string;
        role: Role;
      };

      const user = await this.userService.createUserByAdmin({
        name,
        email,
        password,
        role
      });

      res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  };
}
