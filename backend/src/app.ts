import cors from 'cors';
import express from 'express';
import { CorsOptions } from 'cors';
import { AuthController } from './controllers/AuthController';
import { BugController } from './controllers/BugController';
import { UserController } from './controllers/UserController';
import { errorMiddleware } from './middlewares/errorMiddleware';
import { BugRepository } from './repositories/BugRepository';
import { BugStatusHistoryRepository } from './repositories/BugStatusHistoryRepository';
import { CommentRepository } from './repositories/CommentRepository';
import { UserRepository } from './repositories/UserRepository';
import { AuthService } from './services/AuthService';
import { BugService } from './services/BugService';
import { UserService } from './services/UserService';
import { buildAuthRoutes } from './routes/authRoutes';
import { buildBugRoutes } from './routes/bugRoutes';
import { buildUserRoutes } from './routes/userRoutes';

const userRepository = new UserRepository();
const bugRepository = new BugRepository();
const commentRepository = new CommentRepository();
const bugStatusHistoryRepository = new BugStatusHistoryRepository();

const authService = new AuthService(userRepository);
const userService = new UserService(userRepository);
const bugService = new BugService(
  bugRepository,
  userRepository,
  commentRepository,
  bugStatusHistoryRepository
);

const authController = new AuthController(authService);
const userController = new UserController(userService);
const bugController = new BugController(bugService);

export const app = express();
const corsOptions: CorsOptions = {
  origin: process.env.FRONTEND_ORIGIN ?? 'http://localhost:5173',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

app.use(cors(corsOptions));
app.options('*', cors(corsOptions));
app.use(express.json());

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use('/api/auth', buildAuthRoutes(authController));
app.use('/api/users', buildUserRoutes(userController));
app.use('/api/bugs', buildBugRoutes(bugController));

app.use(errorMiddleware);
