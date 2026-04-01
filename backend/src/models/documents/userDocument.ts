import { Document, Types } from 'mongoose';
import { Role } from '../../constants/enums';

export interface IUserDocument extends Document<Types.ObjectId> {
  name: string;
  email: string;
  password: string;
  role: Role;
  createdAt: Date;
  updatedAt: Date;
}
