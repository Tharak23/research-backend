import { clerkMiddleware, requireAuth as clerkRequireAuth } from '@clerk/express';
import { Request, Response, NextFunction } from 'express';

// Clerk middleware for all routes
export const clerkAuthMiddleware = clerkMiddleware();

// Custom middleware to require authentication
export const requireAuthentication = clerkRequireAuth({
  signInUrl: '/login',
});

// Export as requireAuth for use in routes
export const requireAuth = requireAuthentication;

// Middleware to extract user info and attach to request
export const attachUserInfo = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const auth = req.auth;
    
    if (!auth?.userId) {
      return res.status(401).json({ 
        success: false,
        error: 'Unauthorized',
        message: 'No valid authentication found' 
      });
    }

    // Attach userId to request for easier access in controllers
    (req as any).auth = {
      userId: auth.userId,
      ...auth
    };
    
    next();
  } catch (error) {
    console.error('Error in attachUserInfo middleware:', error);
    return res.status(500).json({ 
      success: false,
      error: 'Internal Server Error',
      message: 'Failed to process authentication' 
    });
  }
};

