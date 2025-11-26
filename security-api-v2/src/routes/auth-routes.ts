import { Router } from 'express';
import { AuthController } from '../controllers/auth-controller';
import { authenticate } from '../middleware/auth';

const router = Router();
const authController = new AuthController();

/**
 * @route POST /login
 * @desc Login user
 * @access Public
 */
router.post('/login', authController.login);

/**
 * @route POST /forgot-password
 * @desc Request password reset
 * @access Public
 */
router.post('/forgot-password', authController.forgotPassword);

/**
 * @route POST /reset-password
 * @desc Reset password with token
 * @access Public
 */
router.post('/reset-password', authController.resetPassword);

/**
 * @route POST /check-reset-token
 * @desc Validate reset token
 * @access Public
 */
router.post('/check-reset-token', authController.validateResetToken);

/**
 * @route GET /my-info
 * @desc Get current user info
 * @access Private
 */
router.get('/my-info', authenticate, authController.userInfo);

/**
 * @route GET /my-info/:userId
 * @desc Get user info by ID
 * @access Private
 */
router.get('/my-info/:userId', authenticate, authController.userById);

/**
 * @route GET /access-token/check
 * @desc Verify access token
 * @access Public
 */
router.get('/access-token/check', authController.verifyToken);

export { router as authRoutes };

