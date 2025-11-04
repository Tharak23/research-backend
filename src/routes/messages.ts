import { Router } from 'express';
import { messagesController } from '../controllers/messagesController.js';
import { requireAuthentication, attachUserInfo } from '../middleware/clerk.js';

const router = Router();

// All routes require authentication
router.use(requireAuthentication);
router.use(attachUserInfo);

// Get all messages
router.get('/', messagesController.getMessages);

// Get conversation with specific user
router.get('/conversation/:otherUserId', messagesController.getConversation);

// Send message
router.post('/', messagesController.sendMessage);

// Mark message as read
router.patch('/:id/read', messagesController.markAsRead);

// Delete message
router.delete('/:id', messagesController.deleteMessage);

export default router;

