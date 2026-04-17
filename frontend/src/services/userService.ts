import { User } from '../types';
import { normalizeUser } from '../utils/mappers';
import { http } from './http';

export const userService = {
  async getUsers(): Promise<User[]> {
    const users = await http<Array<{ id?: string; _id?: string; name: string; email: string; role: User['role'] }>>('/users');
    return users.map((user) => normalizeUser(user));
  }
};
