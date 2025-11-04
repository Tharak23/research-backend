import { config } from 'dotenv';

config();

export const clerkConfig = {
  publishableKey: process.env.CLERK_PUBLISHABLE_KEY || '',
  secretKey: process.env.CLERK_SECRET_KEY || '',
};

// Validate Clerk configuration
if (!clerkConfig.publishableKey || !clerkConfig.secretKey) {
  console.warn('⚠️  WARNING: Clerk keys are not configured. Please set CLERK_PUBLISHABLE_KEY and CLERK_SECRET_KEY in .env file');
}

