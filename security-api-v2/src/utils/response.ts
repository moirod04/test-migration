import { IApiResponse, IApiError } from '../types/api';
import { AppError, ErrorCode } from './errors';

/**
 * Create success response
 */
export const success = <T>(data: T): IApiResponse<T> => {
  return {
    status: true,
    data
  };
};

/**
 * Create error response
 */
export const error = (
  code: number,
  message: string | Error | AppError,
  details?: unknown
): IApiResponse => {
  let errorMessage: string;
  let errorCode: number = code;

  if (message instanceof AppError) {
    errorMessage = message.message;
    errorCode = message.statusCode;
  } else if (message instanceof Error) {
    errorMessage = message.message;
  } else {
    errorMessage = String(message);
  }

  const apiError: IApiError = {
    code: errorCode,
    message: errorMessage
  };

  if (details) {
    apiError.details = details;
  }

  return {
    status: false,
    error: apiError
  };
};

/**
 * Handle error and return response
 */
export const handleError = (err: unknown): IApiResponse => {
  if (err instanceof AppError) {
    return error(err.statusCode, err);
  }

  if (err instanceof Error) {
    return error(ErrorCode.INTERNAL_ERROR, err);
  }

  // Handle string errors (legacy)
  if (typeof err === 'string') {
    const errorCode = getErrorCodeFromString(err);
    return error(errorCode, err);
  }

  return error(
    ErrorCode.INTERNAL_ERROR,
    'An unexpected error occurred'
  );
};

/**
 * Map string error to error code
 */
const getErrorCodeFromString = (errorString: string): number => {
  const errorMap: Record<string, number> = {
    USER_DOESNT_EXISTS: ErrorCode.NOT_FOUND,
    USER_NOT_FOUND: ErrorCode.NOT_FOUND,
    TOKEN_NOT_PROVIDED: ErrorCode.UNAUTHORIZED,
    TOKEN_NOT_VALID: ErrorCode.UNAUTHORIZED,
    TOKEN_EXPIRED: ErrorCode.UNAUTHORIZED,
    MISSING_TOKEN_PARAMS: ErrorCode.BAD_REQUEST,
    MISSING_PASSWORD_PARAMS: ErrorCode.BAD_REQUEST,
    EMPTY_PARAMS: ErrorCode.BAD_REQUEST,
    ACTIVE_DIRECTORY_USER: ErrorCode.FORBIDDEN,
    INVALID_ROL: ErrorCode.BAD_REQUEST,
    MISSING_PROCESS_ID_PARAM: ErrorCode.BAD_REQUEST,
    SOMETHING_WENT_WRONG: ErrorCode.INTERNAL_ERROR
  };

  return errorMap[errorString] || ErrorCode.INTERNAL_ERROR;
};

