import { Role } from '../constants/enums';
import { IUserDocument } from '../models/documents/userDocument';
import { UserRepository } from '../repositories/UserRepository';
import { comparePassword, hashPassword } from '../utils/hash';
import { signToken } from '../utils/jwt';
import { AppError } from '../utils/appError';

export class AuthService {
  constructor(private readonly userRepository: UserRepository) {}

  public async register(payload: {
    name: string;
    email: string;
    password: string;
    role?: Role;
  }): Promise<{ user: IUserDocument; token: string }> {
    if (!payload.name?.trim() || !payload.email?.trim() || !payload.password?.trim()) {
      throw new AppError('Name, email, and password are required', 400);
    }

    const existing = await this.userRepository.findByEmail(payload.email);
    if (existing) {
      throw new AppError('Email already in use', 409);
    }

    const password = await hashPassword(payload.password);
    const user = await this.userRepository.createUser({
      name: payload.name,
      email: payload.email,
      password,
      role: payload.role ?? Role.REPORTER
    });

    const token = signToken({ userId: user.id, role: user.role });
    return { user, token };
  }

  public async login(payload: {
    email: string;
    password: string;
  }): Promise<{ user: IUserDocument; token: string }> {
    if (!payload.email?.trim() || !payload.password?.trim()) {
      throw new AppError('Email and password are required', 400);
    }

    const user = await this.userRepository.findByEmail(payload.email);
    if (!user) {
      throw new AppError('Invalid credentials', 401);
    }

    const valid = await comparePassword(payload.password, user.password);
    if (!valid) {
      throw new AppError('Invalid credentials', 401);
    }

    const token = signToken({ userId: user.id, role: user.role });
    return { user, token };
  }
}
