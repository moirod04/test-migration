/**
 * Custom application error class
 */
export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(
    statusCode: number,
    message: string,
    isOperational = true
  ) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    
    Error.captureStackTrace(this, this.constructor);
  }
}

/**
 * Error codes
 */
export enum ErrorCode {
  // Authentication errors (401)
  UNAUTHORIZED = 401,
  TOKEN_NOT_PROVIDED = 401,
  TOKEN_NOT_VALID = 401,
  TOKEN_EXPIRED = 401,
  
  // Validation errors (400)
  BAD_REQUEST = 400,
  MISSING_PARAMS = 400,
  INVALID_PARAMS = 400,
  
  // Not found errors (404)
  NOT_FOUND = 404,
  USER_NOT_FOUND = 404,
  
  // Forbidden errors (403)
  FORBIDDEN = 403,
  
  // Server errors (500)
  INTERNAL_ERROR = 500,
  DATABASE_ERROR = 500
}

/**
 * Common error messages
 */
export const ErrorMessages = {
  USER_DOESNT_EXISTS: 'User does not exist',
  USER_NOT_FOUND: 'User not found',
  TOKEN_NOT_PROVIDED: 'Token not provided',
  TOKEN_NOT_VALID: 'Token is not valid',
  TOKEN_EXPIRED: 'Token has expired',
  MISSING_TOKEN_PARAMS: 'Missing token parameter',
  MISSING_PASSWORD_PARAMS: 'Missing password parameter',
  EMPTY_PARAMS: 'Empty parameters',
  ACTIVE_DIRECTORY_USER: 'Active Directory user cannot reset password',
  INVALID_ROL: 'Invalid role',
  MISSING_PROCESS_ID_PARAM: 'Missing process ID parameter',
  SOMETHING_WENT_WRONG: 'Something went wrong'
};

/**
 * Create error response
 */
export const createError = (
  code: ErrorCode,
  message: string,
  details?: unknown
): AppError => {
  const error = new AppError(code, message);
  if (details) {
    (error as unknown as { details: unknown }).details = details;
  }
  return error;
};

