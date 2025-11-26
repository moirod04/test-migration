import jwt from 'jsonwebtoken';
import { env } from '../config/env';
import { IJwtPayload } from '../types/auth';

/**
 * Initialize JWT with secret
 */
export const initJwt = (secret: string): void => {
  if (!secret) {
    throw new Error('JWT_SECRET is required');
  }
};

/**
 * Generate JWT token
 */
export const generateToken = (payload: IJwtPayload): string => {
  return jwt.sign(payload, env.JWT_SECRET, {
    expiresIn: env.JWT_EXPIRE_TIME
  });
};

/**
 * Verify JWT token
 */
export const verifyToken = (token: string): IJwtPayload => {
  try {
    return jwt.verify(token, env.JWT_SECRET) as IJwtPayload;
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error('TOKEN_EXPIRED');
    }
    if (error instanceof jwt.JsonWebTokenError) {
      throw new Error('TOKEN_NOT_VALID');
    }
    throw error;
  }
};

/**
 * Generate forgot password token
 */
export const generateForgotPasswordToken = (email: string): string => {
  const payload = {
    email,
    timestamp: Date.now()
  };
  
  return jwt.sign(payload, env.FORGOT_PASSWORD_TOKEN_SECRET);
};

/**
 * Verify forgot password token
 */
export const verifyForgotPasswordToken = (token: string): {
  email: string;
  timestamp: number;
} => {
  try {
    return jwt.verify(
      token,
      env.FORGOT_PASSWORD_TOKEN_SECRET
    ) as { email: string; timestamp: number };
  } catch (error) {
    if (error instanceof jwt.TokenExpiredError) {
      throw new Error('TOKEN_EXPIRED');
    }
    if (error instanceof jwt.JsonWebTokenError) {
      throw new Error('TOKEN_NOT_VALID');
    }
    throw error;
  }
};

