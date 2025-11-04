import { Request, Response } from 'express';

// In-memory storage (replace with database in production)
interface Project {
  id: string;
  title: string;
  description: string;
  status: 'planning' | 'active' | 'completed' | 'on-hold';
  priority?: 'low' | 'medium' | 'high';
  leaderId: string;
  team?: string[];
  createdAt: string;
  updatedAt: string;
}

let projects: Project[] = [];

// Helper to generate ID
const generateId = () => `proj_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;

/**
 * GET /api/projects
 * Get all projects or user's projects
 */
export const getProjects = (req: Request, res: Response) => {
  try {
    const { myProjects } = req.query;
    const userId = (req as any).auth?.userId;

    if (myProjects === 'true' && userId) {
      // Return only user's projects
      const userProjects = projects.filter(p => p.leaderId === userId || p.team?.includes(userId));
      return res.json({
        success: true,
        data: userProjects,
        count: userProjects.length
      });
    }

    // Return all projects
    res.json({
      success: true,
      data: projects,
      count: projects.length
    });
  } catch (error) {
    console.error('Error fetching projects:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch projects',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * GET /api/projects/:id
 * Get a single project by ID
 */
export const getProjectById = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const project = projects.find(p => p.id === id);

    if (!project) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    res.json({
      success: true,
      data: project
    });
  } catch (error) {
    console.error('Error fetching project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch project',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * POST /api/projects
 * Create a new project
 */
export const createProject = (req: Request, res: Response) => {
  try {
    const userId = (req as any).auth?.userId;
    
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Unauthorized'
      });
    }

    const { title, description, status, priority } = req.body;

    if (!title || !description) {
      return res.status(400).json({
        success: false,
        message: 'Title and description are required'
      });
    }

    const newProject: Project = {
      id: generateId(),
      title,
      description,
      status: status || 'planning',
      priority: priority || 'medium',
      leaderId: userId,
      team: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    projects.push(newProject);

    res.status(201).json({
      success: true,
      data: newProject,
      message: 'Project created successfully'
    });
  } catch (error) {
    console.error('Error creating project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to create project',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * PUT /api/projects/:id
 * Update a project
 */
export const updateProject = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = (req as any).auth?.userId;
    
    const projectIndex = projects.findIndex(p => p.id === id);
    
    if (projectIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const project = projects[projectIndex];
    
    // Check if user is the project leader
    if (project.leaderId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to update this project'
      });
    }

    // Update project
    const updatedProject = {
      ...project,
      ...req.body,
      id: project.id, // Don't allow ID change
      leaderId: project.leaderId, // Don't allow leader change via this route
      updatedAt: new Date().toISOString()
    };

    projects[projectIndex] = updatedProject;

    res.json({
      success: true,
      data: updatedProject,
      message: 'Project updated successfully'
    });
  } catch (error) {
    console.error('Error updating project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to update project',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};

/**
 * DELETE /api/projects/:id
 * Delete a project
 */
export const deleteProject = (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const userId = (req as any).auth?.userId;
    
    const projectIndex = projects.findIndex(p => p.id === id);
    
    if (projectIndex === -1) {
      return res.status(404).json({
        success: false,
        message: 'Project not found'
      });
    }

    const project = projects[projectIndex];
    
    // Check if user is the project leader or admin
    if (project.leaderId !== userId) {
      return res.status(403).json({
        success: false,
        message: 'You do not have permission to delete this project'
      });
    }

    projects.splice(projectIndex, 1);

    res.json({
      success: true,
      message: 'Project deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting project:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete project',
      error: error instanceof Error ? error.message : 'Unknown error'
    });
  }
};
