import { AuthService } from '../../../services/auth-service';
import { UserRepository } from '../../../repositories/user-repository';
import { AppError, ErrorCode } from '../../../utils/errors';

// Mock dependencies
jest.mock('../../../repositories/user-repository');
jest.mock('../../../utils/jwt');
jest.mock('../../../utils/hash');

describe('AuthService', () => {
  let authService: AuthService;
  let mockUserRepository: jest.Mocked<UserRepository>;

  beforeEach(() => {
    mockUserRepository = new UserRepository() as jest.Mocked<UserRepository>;
    authService = new AuthService();
    (authService as unknown as { userRepository: UserRepository }).userRepository = mockUserRepository;
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  describe('login', () => {
    it('should login successfully with valid credentials', async () => {
      const mockUser = {
        get: jest.fn().mockReturnValue({
          id: 1,
          username: 'testuser',
          email: 'test@example.com',
          nombre: 'Test',
          apellido: 'User',
          esactivedirectory: false,
          activo: true
        })
      };

      mockUserRepository.findByUsername.mockResolvedValue(mockUser as never);
      mockUserRepository.findByUsernameAndPassword.mockResolvedValue(mockUser as never);

      const { generateToken } = require('../../../utils/jwt');
      generateToken.mockReturnValue('mock-token');

      const { hashPasswordMD5 } = require('../../../utils/hash');
      hashPasswordMD5.mockReturnValue('hashed-password');

      const result = await authService.login({
        username: 'testuser',
        password: 'password123'
      });

      expect(result.status).toBe(true);
      expect(result.data).toHaveProperty('user');
      expect(result.data).toHaveProperty('token');
    });

    it('should fail with invalid username', async () => {
      mockUserRepository.findByUsername.mockResolvedValue(null);

      const result = await authService.login({
        username: 'invalid',
        password: 'password123'
      });

      expect(result.status).toBe(false);
      expect(result.error?.code).toBe(ErrorCode.NOT_FOUND);
    });

    it('should fail with invalid password', async () => {
      const mockUser = {
        get: jest.fn().mockReturnValue({
          id: 1,
          username: 'testuser',
          email: 'test@example.com',
          esactivedirectory: false
        })
      };

      mockUserRepository.findByUsername.mockResolvedValue(mockUser as never);
      mockUserRepository.findByUsernameAndPassword.mockResolvedValue(null);

      const { hashPasswordMD5 } = require('../../../utils/hash');
      hashPasswordMD5.mockReturnValue('hashed-password');

      const result = await authService.login({
        username: 'testuser',
        password: 'wrongpassword'
      });

      expect(result.status).toBe(false);
      expect(result.error?.code).toBe(ErrorCode.NOT_FOUND);
    });
  });

  describe('forgotPassword', () => {
    it('should generate reset token for valid user', async () => {
      const mockUser = {
        get: jest.fn().mockReturnValue({
          id: 1,
          username: 'testuser',
          email: 'test@example.com',
          esactivedirectory: false
        })
      };

      mockUserRepository.findByUsername.mockResolvedValue(mockUser as never);
      mockUserRepository.updateResetToken.mockResolvedValue([1] as never);

      const { generateForgotPasswordToken } = require('../../../utils/jwt');
      generateForgotPasswordToken.mockReturnValue('reset-token');

      const result = await authService.forgotPassword({
        username: 'testuser'
      });

      expect(result.status).toBe(true);
      expect(result.data).toHaveProperty('email');
    });

    it('should fail for non-existent user', async () => {
      mockUserRepository.findByUsername.mockResolvedValue(null);

      const result = await authService.forgotPassword({
        username: 'invalid'
      });

      expect(result.status).toBe(false);
      expect(result.error?.code).toBe(ErrorCode.NOT_FOUND);
    });

    it('should fail for Active Directory user', async () => {
      const mockUser = {
        get: jest.fn().mockReturnValue({
          id: 1,
          username: 'testuser',
          email: 'test@example.com',
          esactivedirectory: true
        })
      };

      mockUserRepository.findByUsername.mockResolvedValue(mockUser as never);

      const result = await authService.forgotPassword({
        username: 'testuser'
      });

      expect(result.status).toBe(false);
      expect(result.error?.code).toBe(ErrorCode.FORBIDDEN);
    });
  });

  describe('resetPassword', () => {
    it('should reset password with valid token', async () => {
      const mockUser = {
        id: 1,
        email: 'test@example.com'
      };

      mockUserRepository.findByResetToken.mockResolvedValue(mockUser as never);
      mockUserRepository.updatePassword.mockResolvedValue([1] as never);
      mockUserRepository.updateResetToken.mockResolvedValue([1] as never);

      const { verifyForgotPasswordToken } = require('../../../utils/jwt');
      verifyForgotPasswordToken.mockReturnValue({
        email: 'test@example.com',
        timestamp: Date.now() - 1000 * 60 * 60 // 1 hour ago
      });

      const { hashPasswordMD5 } = require('../../../utils/hash');
      hashPasswordMD5.mockReturnValue('hashed-password');

      const result = await authService.resetPassword({
        token: 'valid-token',
        password: 'newpassword123'
      });

      expect(result.status).toBe(true);
    });

    it('should fail with expired token', async () => {
      const { verifyForgotPasswordToken } = require('../../../utils/jwt');
      verifyForgotPasswordToken.mockImplementation(() => {
        throw new Error('TOKEN_EXPIRED');
      });

      const result = await authService.resetPassword({
        token: 'expired-token',
        password: 'newpassword123'
      });

      expect(result.status).toBe(false);
    });

    it('should fail with missing parameters', async () => {
      const result = await authService.resetPassword({
        token: '',
        password: 'newpassword123'
      });

      expect(result.status).toBe(false);
      expect(result.error?.code).toBe(ErrorCode.BAD_REQUEST);
    });
  });
});

