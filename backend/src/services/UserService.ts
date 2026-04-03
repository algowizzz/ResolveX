import { Role } from '../constants/enums';
import { UserRepository } from '../repositories/UserRepository';
import { AppError } from '../utils/appError';
import { hashPassword } from '../utils/hash';

export class UserService {
  constructor(private readonly userRepository: UserRepository) {}

  public async listUsers(): Promise<unknown[]> {
    const users = await this.userRepository.findAll();
    return users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt
    }));
  }

  public async createUserByAdmin(payload: {
    name: string;
    email: string;
    password: string;
    role: Role;
  }): Promise<unknown> {
    const existing = await this.userRepository.findByEmail(payload.email);
    if (existing) {
      throw new AppError('Email already in use', 409);
    }

    const user = await this.userRepository.createUser({
      ...payload,
      password: await hashPassword(payload.password)
    });

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt
    };
  }
}
