import { Router } from 'express';
import { UserController } from '../controllers/UserController';
import { authenticate } from '../middlewares/authMiddleware';
import { Role } from '../constants/enums';
import { authorize } from '../middlewares/roleMiddleware';

export const buildUserRoutes = (userController: UserController): Router => {
  const router = Router();

  router.use(authenticate);
  router.use(authorize(Role.ADMIN));

  router.get('/', userController.listUsers);
  router.post('/', userController.createUser);

  return router;
};
