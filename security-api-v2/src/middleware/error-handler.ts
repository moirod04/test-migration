import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/errors';
import { handleError } from '../utils/response';

/**
 * Error handling middleware
 */
export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  const errorResponse = handleError(err);
  const statusCode = errorResponse.error?.code || 500;

  res.status(statusCode).json(errorResponse);
};

/**
 * 404 handler
 */
export const notFoundHandler = (
  req: Request,
  res: Response,
  next: NextFunction
): void => {
  res.status(404).json({
    status: false,
    error: {
      code: 404,
      message: `Route ${req.originalUrl} not found`
    }
  });
};

