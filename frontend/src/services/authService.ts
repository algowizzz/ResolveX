import { AuthResponse, Role, User } from '../types';
import { normalizeUser } from '../utils/mappers';
import { http } from './http';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  role: Role;
}

export const authService = {
  async login(payload: LoginPayload): Promise<{ token: string; user: User }> {
    const result = await http<AuthResponse>('/auth/login', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    return {
      token: result.token,
      user: normalizeUser(result.user)
    };
  },

  async register(payload: RegisterPayload): Promise<{ token: string; user: User }> {
    const result = await http<AuthResponse>('/auth/register', {
      method: 'POST',
      body: JSON.stringify(payload)
    });

    return {
      token: result.token,
      user: normalizeUser(result.user)
    };
  }
};
