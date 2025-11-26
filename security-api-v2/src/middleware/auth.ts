import { Request, Response, NextFunction } from 'express';
import { verifyToken } from '../utils/jwt';
import { AppError, ErrorCode, ErrorMessages } from '../utils/errors';
import { IAuthenticatedRequest } from '../types/api';

/**
 * Authentication middleware
 */
export const authenticate = (
  req: Request & IAuthenticatedRequest,
  res: Response,
  next: NextFunction
): void => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader) {
      throw new AppError(ErrorCode.UNAUTHORIZED, ErrorMessages.TOKEN_NOT_PROVIDED);
    }

    const token = authHeader.split(' ')[1];
    
    if (!token) {
      throw new AppError(ErrorCode.UNAUTHORIZED, ErrorMessages.TOKEN_NOT_PROVIDED);
    }

    try {
      const decoded = verifyToken(token);
      req.user = {
        id: decoded.id,
        email: decoded.email,
        username: decoded.email // Can be enhanced with actual username lookup
      };
      next();
    } catch (error) {
      throw new AppError(ErrorCode.UNAUTHORIZED, ErrorMessages.TOKEN_NOT_VALID);
    }
  } catch (error) {
    next(error);
  }
};

