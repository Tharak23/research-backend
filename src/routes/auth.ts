import { Router } from 'express';
import { authController } from '../controllers/authController.js';
import { requireAuthentication, attachUserInfo } from '../middleware/clerk.js';

const router = Router();

// All routes require authentication
router.use(requireAuthentication);
router.use(attachUserInfo);

// Get current user
router.get('/me', authController.getCurrentUser);

// Update user metadata
router.patch('/me', authController.updateUserMetadata);

// Verify token
router.get('/verify', authController.verifyToken);

export default router;

