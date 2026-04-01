import { Schema, model } from 'mongoose';
import { Role } from '../constants/enums';
import { IUserDocument } from './documents/userDocument';

const userSchema = new Schema<IUserDocument>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: {
      type: String,
      enum: Object.values(Role),
      required: true,
      default: Role.REPORTER
    }
  },
  { timestamps: true }
);

export const UserModel = model<IUserDocument>('User', userSchema);
