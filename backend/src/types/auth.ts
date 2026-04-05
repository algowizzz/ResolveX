import { Role } from '../constants/enums';

export interface AuthPayload {
  userId: string;
  role: Role;
}

export interface AuthenticatedRequestUser extends AuthPayload {
  email: string;
}
