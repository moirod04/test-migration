/**
 * Standard API response structure
 */
export interface IApiResponse<T = unknown> {
  status: boolean;
  data?: T;
  error?: IApiError;
}

/**
 * API error structure
 */
export interface IApiError {
  code: number;
  message: string;
  details?: unknown;
}

/**
 * Pagination parameters
 */
export interface IPaginationParams {
  start?: number | string;
  limit?: number;
}

/**
 * Query parameters with pagination
 */
export interface IQueryParams extends IPaginationParams {
  [key: string]: unknown;
}

/**
 * Request with authenticated user
 */
export interface IAuthenticatedRequest {
  user?: {
    id: number;
    email: string;
    username: string;
  };
}

