import { Router } from 'express';
import authRoutes from './auth.js';
import projectsRoutes from './projects.js';
import tasksRoutes from './tasks.js';
import messagesRoutes from './messages.js';
import profileRoutes from './profile.js';

const router = Router();

// API Routes
router.use('/auth', authRoutes);
router.use('/projects', projectsRoutes);
router.use('/tasks', tasksRoutes);
router.use('/messages', messagesRoutes);
router.use('/profile', profileRoutes);

// Health check
router.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'ResearchHub API is running',
    timestamp: new Date().toISOString()
  });
});

export default router;

