import { Request, Response } from 'express';
import { clerkClient } from '@clerk/express';

export const profileController = {
  // Get user profile
  async getProfile(req: Request, res: Response) {
    try {
      const userId = (req as any).userId;
      const user = await clerkClient.users.getUser(userId);

      return res.json({
        success: true,
        data: {
          id: user.id,
          email: user.emailAddresses[0]?.emailAddress || '',
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          imageUrl: user.imageUrl,
          role: user.publicMetadata?.role || 'student',
          institution: user.publicMetadata?.institution || '',
          bio: user.publicMetadata?.bio || '',
          phoneNumber: user.phoneNumbers[0]?.phoneNumber || '',
          createdAt: user.createdAt,
          updatedAt: user.updatedAt,
        }
      });
    } catch (error) {
      console.error('Error fetching profile:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch profile'
      });
    }
  },

  // Update user profile
  async updateProfile(req: Request, res: Response) {
    try {
      const userId = (req as any).userId;
      const { firstName, lastName, role, institution, bio } = req.body;

      const updateData: any = {};
      
      if (firstName) updateData.firstName = firstName;
      if (lastName) updateData.lastName = lastName;

      // Update public metadata
      updateData.publicMetadata = {
        ...(role && { role }),
        ...(institution && { institution }),
        ...(bio && { bio }),
      };

      const user = await clerkClient.users.updateUser(userId, updateData);

      return res.json({
        success: true,
        data: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.publicMetadata?.role,
          institution: user.publicMetadata?.institution,
          bio: user.publicMetadata?.bio,
        }
      });
    } catch (error) {
      console.error('Error updating profile:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to update profile'
      });
    }
  },

  // Get another user's profile (public info only)
  async getUserProfile(req: Request, res: Response) {
    try {
      const { userId } = req.params;
      const user = await clerkClient.users.getUser(userId);

      return res.json({
        success: true,
        data: {
          id: user.id,
          firstName: user.firstName || '',
          lastName: user.lastName || '',
          imageUrl: user.imageUrl,
          role: user.publicMetadata?.role || 'student',
          institution: user.publicMetadata?.institution || '',
          bio: user.publicMetadata?.bio || '',
        }
      });
    } catch (error) {
      console.error('Error fetching user profile:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch user profile'
      });
    }
  }
};

