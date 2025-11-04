import { Router } from 'express';
import { profileController } from '../controllers/profileController.js';
import { requireAuthentication, attachUserInfo } from '../middleware/clerk.js';

const router = Router();

// All routes require authentication
router.use(requireAuthentication);
router.use(attachUserInfo);

// Get current user profile
router.get('/', profileController.getProfile);

// Update current user profile
router.put('/', profileController.updateProfile);

// Get another user's profile
router.get('/:userId', profileController.getUserProfile);

export default router;

