import { Request, Response } from 'express';
import { clerkClient } from '@clerk/express';

export const authController = {
  // Get current user info from Clerk
  async getCurrentUser(req: Request, res: Response) {
    try {
      const userId = (req as any).userId;
      
      if (!userId) {
        return res.status(401).json({
          success: false,
          error: 'Unauthorized'
        });
      }

      const user = await clerkClient.users.getUser(userId);
      
      // Extract user metadata to determine role
      const role = user.publicMetadata?.role as string || 'student';
      const institution = user.publicMetadata?.institution as string;

      return res.json({
        success: true,
        data: {
          id: user.id,
          email: user.emailAddresses[0]?.emailAddress || '',
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          role,
          institution,
          imageUrl: user.imageUrl,
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        }
      });
    } catch (error) {
      console.error('Error fetching user:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch user information'
      });
    }
  },

  // Update user metadata (role, institution, etc.)
  async updateUserMetadata(req: Request, res: Response) {
    try {
      const userId = (req as any).userId;
      const { role, institution } = req.body;

      if (!userId) {
        return res.status(401).json({
          success: false,
          error: 'Unauthorized'
        });
      }

      const user = await clerkClient.users.updateUser(userId, {
        publicMetadata: {
          role,
          institution,
        }
      });

      return res.json({
        success: true,
        data: {
          id: user.id,
          role: user.publicMetadata?.role,
          institution: user.publicMetadata?.institution,
        }
      });
    } catch (error) {
      console.error('Error updating user metadata:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to update user information'
      });
    }
  },

  // Verify token (for client-side validation)
  async verifyToken(req: Request, res: Response) {
    try {
      const userId = (req as any).userId;
      
      if (!userId) {
        return res.status(401).json({
          success: false,
          error: 'Invalid token'
        });
      }

      return res.json({
        success: true,
        data: {
          userId,
          valid: true
        }
      });
    } catch (error) {
      return res.status(401).json({
        success: false,
        error: 'Invalid token'
      });
    }
  }
};

