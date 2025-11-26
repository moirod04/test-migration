import { Request, Response, NextFunction } from 'express';
import { AuthService } from '../services/auth-service';
import { success, handleError } from '../utils/response';
import { getCache, setCache } from '../utils/cache';
import { env } from '../config/env';
import { IAuthenticatedRequest } from '../types/api';

/**
 * Authentication controller
 */
export class AuthController {
  private authService: AuthService;

  constructor() {
    this.authService = new AuthService();
  }

  /**
   * Login endpoint
   */
  login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { username, password } = req.body;

      if (!username || !password) {
        res.status(400).json({
          status: false,
          error: { code: 400, message: 'Username and password are required' }
        });
        return;
      }

      const response = await this.authService.login({ username, password });

      if (!response.status) {
        res.status(response.error?.code || 500).json(response);
        return;
      }

      res.status(200).json(success(response.data));
    } catch (error) {
      next(error);
    }
  };

  /**
   * Forgot password endpoint
   */
  forgotPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { username } = req.body;

      if (!username) {
        res.status(400).json({
          status: false,
          error: { code: 400, message: 'Username is required' }
        });
        return;
      }

      const response = await this.authService.forgotPassword({ username });

      if (!response.status) {
        res.status(response.error?.code || 500).json(response);
        return;
      }

      res.status(200).json(success(response.data));
    } catch (error) {
      next(error);
    }
  };

  /**
   * Reset password endpoint
   */
  resetPassword = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { token, password } = req.body;

      if (!token || !password) {
        res.status(400).json({
          status: false,
          error: { code: 400, message: 'Token and password are required' }
        });
        return;
      }

      const response = await this.authService.resetPassword({ token, password });

      if (!response.status) {
        res.status(response.error?.code || 500).json(response);
        return;
      }

      res.status(200).json(success(response.data));
    } catch (error) {
      next(error);
    }
  };

  /**
   * Validate reset token endpoint
   */
  validateResetToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { token } = req.body;

      if (!token) {
        res.status(400).json({
          status: false,
          error: { code: 400, message: 'Token is required' }
        });
        return;
      }

      const response = await this.authService.validateResetToken({ token });

      if (!response.status) {
        res.status(response.error?.code || 500).json(response);
        return;
      }

      res.status(200).json(success(response.data));
    } catch (error) {
      next(error);
    }
  };

  /**
   * Get user info endpoint
   */
  userInfo = async (
    req: Request & IAuthenticatedRequest,
    res: Response,
    next: NextFunction
  ): Promise<void> => {
    try {
      const token = req.headers.authorization?.split(' ')[1];

      if (!token) {
        res.status(401).json({
          status: false,
          error: { code: 401, message: 'Token not provided' }
        });
        return;
      }

      // Check cache
      const cacheKey = `user_info_${token}`;
      const cacheData = await getCache(cacheKey);
      if (cacheData) {
        res.status(200).json(cacheData);
        return;
      }

      const response = await this.authService.getUserInfo({ token });

      if (!response.status) {
        res.status(response.error?.code || 500).json(response);
        return;
      }

      const result = success(response.data);
      await setCache(cacheKey, result, 3600);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Get user by ID endpoint
   */
  userById = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { userId } = req.params;

      if (!userId) {
        res.status(400).json({
          status: false,
          error: { code: 400, message: 'User ID is required' }
        });
        return;
      }

      const cacheKey = `user_${userId}`;
      const cacheData = await getCache(cacheKey);
      if (cacheData) {
        res.status(200).json(cacheData);
        return;
      }

      // TODO: Implement getUserById service method
      res.status(501).json({
        status: false,
        error: { code: 501, message: 'Not implemented yet' }
      });
    } catch (error) {
      next(error);
    }
  };

  /**
   * Verify token endpoint
   */
  verifyToken = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
      const { token } = req.query;

      if (!token || typeof token !== 'string') {
        res.status(401).json({
          status: false,
          error: { code: 401, message: 'Token not provided' }
        });
        return;
      }

      const response = await this.authService.verifyToken({ token });

      if (!response.status) {
        res.status(response.error?.code || 403).json(response);
        return;
      }

      res.status(200).json(success(response.data));
    } catch (error) {
      next(error);
    }
  };
}

