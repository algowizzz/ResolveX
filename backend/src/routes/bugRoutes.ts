import { Router } from 'express';
import { Role } from '../constants/enums';
import { BugController } from '../controllers/BugController';
import { authenticate } from '../middlewares/authMiddleware';
import { authorize } from '../middlewares/roleMiddleware';

export const buildBugRoutes = (bugController: BugController): Router => {
  const router = Router();

  router.use(authenticate);

  router.post('/', authorize(Role.REPORTER, Role.ADMIN), bugController.createBug);
  router.get('/', bugController.getMyBugs);
  router.get('/:id/timeline', bugController.getBugTimeline);

  router.patch('/:id/assign', authorize(Role.ADMIN), bugController.assignBug);
  router.patch('/:id/status', authorize(Role.ADMIN, Role.DEVELOPER), bugController.updateStatus);
  router.post('/:id/comments', bugController.addComment);

  return router;
};
