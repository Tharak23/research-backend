import { Router } from 'express';
import * as tasksController from '../controllers/tasksController.js';
import { requireAuth, attachUserInfo } from '../middleware/clerk.js';

const router = Router();

// All routes require authentication
router.use(requireAuth);
router.use(attachUserInfo);

// GET /api/tasks - Get all tasks (with optional filters)
router.get('/', tasksController.getTasks);

// GET /api/tasks/:id - Get a single task by ID
router.get('/:id', tasksController.getTaskById);

// POST /api/tasks - Create a new task
router.post('/', tasksController.createTask);

// PUT /api/tasks/:id - Update a task
router.put('/:id', tasksController.updateTask);

// DELETE /api/tasks/:id - Delete a task
router.delete('/:id', tasksController.deleteTask);

export default router;
