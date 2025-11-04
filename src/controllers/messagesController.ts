import { Request, Response } from 'express';
import { Message } from '../types/index.js';

// In-memory storage (replace with database in production)
const messages: Map<string, Message> = new Map();

export const messagesController = {
  // Get all messages for current user
  async getMessages(req: Request, res: Response) {
    try {
      const userId = (req as any).userId;

      const userMessages = Array.from(messages.values()).filter(
        m => m.senderId === userId || m.receiverId === userId
      );

      return res.json({
        success: true,
        data: userMessages
      });
    } catch (error) {
      console.error('Error fetching messages:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch messages'
      });
    }
  },

  // Get conversation between two users
  async getConversation(req: Request, res: Response) {
    try {
      const userId = (req as any).userId;
      const { otherUserId } = req.params;

      const conversation = Array.from(messages.values()).filter(
        m => 
          (m.senderId === userId && m.receiverId === otherUserId) ||
          (m.senderId === otherUserId && m.receiverId === userId)
      );

      return res.json({
        success: true,
        data: conversation
      });
    } catch (error) {
      console.error('Error fetching conversation:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch conversation'
      });
    }
  },

  // Send message
  async sendMessage(req: Request, res: Response) {
    try {
      const userId = (req as any).userId;
      const { receiverId, content } = req.body;

      if (!receiverId || !content) {
        return res.status(400).json({
          success: false,
          error: 'Receiver ID and content are required'
        });
      }

      const newMessage: Message = {
        id: Date.now().toString(),
        senderId: userId,
        receiverId,
        content,
        read: false,
        createdAt: new Date(),
      };

      messages.set(newMessage.id, newMessage);

      return res.status(201).json({
        success: true,
        data: newMessage
      });
    } catch (error) {
      console.error('Error sending message:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to send message'
      });
    }
  },

  // Mark message as read
  async markAsRead(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const message = messages.get(id);

      if (!message) {
        return res.status(404).json({
          success: false,
          error: 'Message not found'
        });
      }

      message.read = true;
      messages.set(id, message);

      return res.json({
        success: true,
        data: message
      });
    } catch (error) {
      console.error('Error marking message as read:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to update message'
      });
    }
  },

  // Delete message
  async deleteMessage(req: Request, res: Response) {
    try {
      const userId = (req as any).userId;
      const { id } = req.params;

      const message = messages.get(id);

      if (!message) {
        return res.status(404).json({
          success: false,
          error: 'Message not found'
        });
      }

      // Only sender can delete message
      if (message.senderId !== userId) {
        return res.status(403).json({
          success: false,
          error: 'You can only delete your own messages'
        });
      }

      messages.delete(id);

      return res.json({
        success: true,
        message: 'Message deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting message:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to delete message'
      });
    }
  }
};

