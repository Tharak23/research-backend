import { Request, Response } from 'express';

// In-memory storage (replace with database in production)
interface Task {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'review' | 'completed';
  priority?: 'low' | 'medium' | 'high';
  projectId?: string;
  assignedTo?: string;
  createdBy: string;
  dueDate?: string;
  createdAt: string;
  updatedAt: string;
}

let tasks: Task[] = [];

// Helper to generate ID
const generateId = () => `task_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

/**
 * GET /api/tasks
 * Get all tasks with optional filters
 */
export const getTasks = (req: Request, res: Response) => {
  try {
    const { projectId, myTasks } = req.query;
    const userId = (req as any).auth?.userId;

    let filteredTasks = [...tasks];

    // Filter by project
    if (projectId) {
      filteredTasks = filteredTasks.filter(t => t.projectId === projectId);
    }

    // Filter by user's tasks
    if (myTasks === 'true' && userId) {
      filteredTasks = filteredTasks.filter(t => t.assignedTo === userId || t.createdBy === userId);
    }

    res.json({
      success: true,
      data: filteredTasks,
      count: filteredTasks.length
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch tasks',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * GET /api/tasks/:id
 * Get a single task by ID
 */
export const getTaskById = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const task = tasks.find(t => t.id === id);

    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    res.json({
      success: true,
      data: task
    });
  } catch (error) {
    console.error('Error fetching task:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch task',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * POST /api/tasks
 * Create a new task
 */
export const createTask = (req: Request, res: Response) => {
  try {
    const userId = (req as any).auth?.userId;
    
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized'
      });
    }

    const { title, description, status, priority, projectId, assignedTo, dueDate } = req.body;

    if (!title) {
      return res.status(400).json({
        success: false,
        message: 'Title is required'
      });
    }

    const newTask: Task = {
      id: generateId(),
      title,
      description: description || '',
      status: status || 'todo',
      priority: priority || 'medium',
      projectId,
      assignedTo,
      createdBy: userId,
      dueDate,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    tasks.push(newTask);

    res.status(201).json({
      success: true,
      data: newTask,
      message: 'Task created successfully'
    });
  } catch (error) {
    console.error('Error creating task:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create task',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * PUT /api/tasks/:id
 * Update a task
 */
export const updateTask = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const taskIndex = tasks.findIndex(t => t.id === id);
    
    if (taskIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    const task = tasks[taskIndex];
    
    // Update task
    const updatedTask = {
      ...task,
      ...req.body,
      id: task.id, // Don't allow ID change
      createdBy: task.createdBy, // Don't allow creator change
      updatedAt: new Date().toISOString()
    };

    tasks[taskIndex] = updatedTask;

    res.json({
      success: true,
      data: updatedTask,
      message: 'Task updated successfully'
    });
  } catch (error) {
    console.error('Error updating task:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update task',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * DELETE /api/tasks/:id
 * Delete a task
 */
export const deleteTask = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = (req as any).auth?.userId;
    
    const taskIndex = tasks.findIndex(t => t.id === id);
    
    if (taskIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Task not found'
      });
    }

    const task = tasks[taskIndex];
    
    // Check if user is the creator
    if (task.createdBy !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to delete this task'
      });
    }

    tasks.splice(taskIndex, 1);

    res.json({
      success: true,
      message: 'Task deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete task',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};
