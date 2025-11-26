import { UserRepository } from '../repositories/user-repository';
import { hashPasswordMD5 } from '../utils/hash';
import { generateToken, generateForgotPasswordToken, verifyForgotPasswordToken } from '../utils/jwt';
import { ILoginParams, ILoginResponse, IForgotPasswordParams, IResetPasswordParams, IValidateResetTokenParams, IUserInfoParams, IVerifyTokenParams } from '../types/auth';
import { IApiResponse } from '../types/api';
import { AppError, ErrorCode, ErrorMessages } from '../utils/errors';

/**
 * Authentication service
 */
export class AuthService {
  private userRepository: UserRepository;

  constructor() {
    this.userRepository = new UserRepository();
  }

  /**
   * Login user
   */
  async login(params: ILoginParams): Promise<IApiResponse<ILoginResponse>> {
    try {
      const { username, password } = params;

      // Find user
      const userRequest = await this.userRepository.findByUsername(username);
      if (!userRequest) {
        throw new AppError(ErrorCode.NOT_FOUND, ErrorMessages.USER_DOESNT_EXISTS);
      }

      const userInstance = userRequest.get({ plain: true });

      // Handle Active Directory users
      if (userInstance.esactivedirectory) {
        // TODO: Implement Active Directory authentication
        // For now, return success (legacy behavior)
        const token = await this.generateAccessToken({
          email: userInstance.email || '',
          id: userInstance.id
        });

        return {
          status: true,
          data: {
            user: {
              id: userInstance.id,
              username: userInstance.username,
              nombre: userInstance.nombre || '',
              apellido: userInstance.apellido || '',
              email: userInstance.email || '',
              esactivedirectory: userInstance.esactivedirectory
            },
            token
          }
        };
      }

      // Verify password (MD5 for legacy compatibility)
      const encryptedPassword = hashPasswordMD5(password);
      const isUserCorrect = await this.userRepository.findByUsernameAndPassword(
        username,
        encryptedPassword
      );

      if (!isUserCorrect) {
        throw new AppError(ErrorCode.NOT_FOUND, ErrorMessages.USER_DOESNT_EXISTS);
      }

      // Generate token
      const token = await this.generateAccessToken({
        email: userInstance.email || '',
        id: userInstance.id
      });

      return {
        status: true,
        data: {
          user: {
            id: userInstance.id,
            username: userInstance.username,
            nombre: userInstance.nombre || '',
            apellido: userInstance.apellido || '',
            email: userInstance.email || '',
            esactivedirectory: userInstance.esactivedirectory
          },
          token
        }
      };
    } catch (error) {
      if (error instanceof AppError) {
        return { status: false, error: { code: error.statusCode, message: error.message } };
      }
      return {
        status: false,
        error: { code: ErrorCode.INTERNAL_ERROR, message: String(error) }
      };
    }
  }

  /**
   * Forgot password
   */
  async forgotPassword(params: IForgotPasswordParams): Promise<IApiResponse<{ email: string }>> {
    try {
      const { username } = params;

      const userExists = await this.userRepository.findByUsername(username, true);
      if (!userExists) {
        throw new AppError(ErrorCode.NOT_FOUND, ErrorMessages.USER_DOESNT_EXISTS);
      }

      const user = userExists.get({ plain: true });

      if (user.esactivedirectory) {
        throw new AppError(ErrorCode.FORBIDDEN, ErrorMessages.ACTIVE_DIRECTORY_USER);
      }

      // Generate reset token
      const token = generateForgotPasswordToken(user.email || '');
      await this.userRepository.updateResetToken(user.email || '', token);

      // TODO: Send email via email service
      // For now, just return success

      return {
        status: true,
        data: { email: user.email || '' }
      };
    } catch (error) {
      if (error instanceof AppError) {
        return { status: false, error: { code: error.statusCode, message: error.message } };
      }
      return {
        status: false,
        error: { code: ErrorCode.INTERNAL_ERROR, message: String(error) }
      };
    }
  }

  /**
   * Reset password
   */
  async resetPassword(params: IResetPasswordParams): Promise<IApiResponse<null>> {
    try {
      const { token, password } = params;

      if (!token || !password) {
        throw new AppError(
          ErrorCode.BAD_REQUEST,
          !token ? ErrorMessages.MISSING_TOKEN_PARAMS : ErrorMessages.MISSING_PASSWORD_PARAMS
        );
      }

      // Verify token
      const decoded = verifyForgotPasswordToken(token);
      const currentTime = Date.now();
      const hoursDiff = (currentTime - decoded.timestamp) / (1000 * 60 * 60);

      if (hoursDiff > 24) {
        throw new AppError(ErrorCode.UNAUTHORIZED, ErrorMessages.TOKEN_EXPIRED);
      }

      // Find user by token
      const userInstance = await this.userRepository.findByResetToken(token);
      if (!userInstance) {
        throw new AppError(ErrorCode.UNAUTHORIZED, ErrorMessages.TOKEN_EXPIRED);
      }

      // Update password (MD5 for legacy compatibility)
      const encryptedPassword = hashPasswordMD5(password);
      await this.userRepository.updatePassword(userInstance.id, encryptedPassword);
      await this.userRepository.updateResetToken(userInstance.email || '', null);

      return { status: true, data: null };
    } catch (error) {
      if (error instanceof AppError) {
        return { status: false, error: { code: error.statusCode, message: error.message } };
      }
      return {
        status: false,
        error: { code: ErrorCode.INTERNAL_ERROR, message: String(error) }
      };
    }
  }

  /**
   * Validate reset token
   */
  async validateResetToken(params: IValidateResetTokenParams): Promise<IApiResponse<null>> {
    try {
      const { token } = params;

      // Verify token
      const decoded = verifyForgotPasswordToken(token);
      const currentTime = Date.now();
      const hoursDiff = (currentTime - decoded.timestamp) / (1000 * 60 * 60);

      if (hoursDiff > 24) {
        throw new AppError(ErrorCode.UNAUTHORIZED, ErrorMessages.TOKEN_EXPIRED);
      }

      // Verify user exists with this token
      const userInstance = await this.userRepository.findByResetToken(token);
      if (!userInstance) {
        throw new AppError(ErrorCode.UNAUTHORIZED, ErrorMessages.TOKEN_EXPIRED);
      }

      return { status: true, data: null };
    } catch (error) {
      if (error instanceof AppError) {
        return { status: false, error: { code: error.statusCode, message: error.message } };
      }
      return {
        status: false,
        error: { code: ErrorCode.INTERNAL_ERROR, message: String(error) }
      };
    }
  }

  /**
   * Get user info by token
   */
  async getUserInfo(params: IUserInfoParams): Promise<IApiResponse<unknown>> {
    try {
      const { token } = params;

      if (!token) {
        throw new AppError(ErrorCode.UNAUTHORIZED, ErrorMessages.TOKEN_NOT_PROVIDED);
      }

      // Find access token
      const accessToken = await this.userRepository.findAccessToken(token);
      if (!accessToken) {
        throw new AppError(ErrorCode.UNAUTHORIZED, ErrorMessages.TOKEN_NOT_VALID);
      }

      const userId = accessToken.idUsuario;

      // Get user with relations
      const userInfo = await this.userRepository.findByIdWithRelations(userId, true);
      if (!userInfo || userInfo.length === 0) {
        throw new AppError(ErrorCode.NOT_FOUND, ErrorMessages.USER_NOT_FOUND);
      }

      // TODO: Implement full user info with hierarchy, companies, etc.
      // For now, return basic user info
      const user = userInfo[0].get({ plain: true });

      return {
        status: true,
        data: user
      };
    } catch (error) {
      if (error instanceof AppError) {
        return { status: false, error: { code: error.statusCode, message: error.message } };
      }
      return {
        status: false,
        error: { code: ErrorCode.INTERNAL_ERROR, message: String(error) }
      };
    }
  }

  /**
   * Verify token
   */
  async verifyToken(params: IVerifyTokenParams): Promise<IApiResponse<unknown>> {
    try {
      const { token } = params;

      const accessToken = await this.userRepository.findAccessToken(token);
      if (!accessToken) {
        throw new AppError(ErrorCode.UNAUTHORIZED, ErrorMessages.TOKEN_NOT_VALID);
      }

      const userInfo = await this.getUserInfo({ token });
      if (!userInfo.status) {
        throw new AppError(ErrorCode.UNAUTHORIZED, ErrorMessages.TOKEN_NOT_VALID);
      }

      return {
        status: true,
        data: { user: userInfo.data }
      };
    } catch (error) {
      if (error instanceof AppError) {
        return { status: false, error: { code: error.statusCode, message: error.message } };
      }
      return {
        status: false,
        error: { code: ErrorCode.INTERNAL_ERROR, message: String(error) }
      };
    }
  }

  /**
   * Generate access token
   */
  private async generateAccessToken(user: { email: string; id: number }): Promise<string> {
    const payload = {
      email: user.email,
      id: user.id,
      generatedAt: Date.now()
    };

    const token = generateToken(payload);
    await this.userRepository.createAccessToken(user.id, token);
    return token;
  }
}

