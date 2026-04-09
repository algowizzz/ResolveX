import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import { env } from '../config/env';
import { AuthPayload } from '../types/auth';

const signOptions: SignOptions = {
  expiresIn: env.jwtExpiresIn as SignOptions['expiresIn']
};

export const signToken = (payload: AuthPayload): string =>
  jwt.sign(payload, env.jwtSecret as Secret, signOptions);

export const verifyToken = (token: string): AuthPayload =>
  jwt.verify(token, env.jwtSecret as Secret) as AuthPayload;
// auth improvement
