/**
 * Login request parameters
 */
export interface ILoginParams {
  username: string;
  password: string;
}

/**
 * Login response data
 */
export interface ILoginResponse {
  user: IUserData;
  token: string;
}

/**
 * User data structure
 */
export interface IUserData {
  id: number;
  username: string;
  nombre: string;
  apellido: string;
  email: string;
  esactivedirectory: boolean;
  roles?: IRoleData[];
  hierarchy?: IHierarchyData[];
}

/**
 * Role data structure
 */
export interface IRoleData {
  id: number;
  name: string;
}

/**
 * Hierarchy data structure
 */
export interface IHierarchyData {
  id: number;
  name: string;
  levelHierarchyId: number;
  father?: number;
  costCenter?: unknown;
  idUnSgs?: number;
  idEmpresa?: number;
}

/**
 * Forgot password parameters
 */
export interface IForgotPasswordParams {
  username: string;
}

/**
 * Reset password parameters
 */
export interface IResetPasswordParams {
  token: string;
  password: string;
}

/**
 * Validate reset token parameters
 */
export interface IValidateResetTokenParams {
  token: string;
}

/**
 * User info parameters
 */
export interface IUserInfoParams {
  token?: string;
  userId?: number;
}

/**
 * Verify token parameters
 */
export interface IVerifyTokenParams {
  token: string;
}

/**
 * JWT payload structure
 */
export interface IJwtPayload {
  email: string;
  id: number;
  generatedAt: number;
}

