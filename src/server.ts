import express from 'express';
import helmet from 'helmet';
import morgan from 'morgan';
import { appConfig } from './config/index.js';
import { corsMiddleware } from './middleware/cors.js';
import { clerkAuthMiddleware } from './middleware/clerk.js';
import { errorHandler } from './middleware/errorHandler.js';
import routes from './routes/index.js';

const app = express();

// Security middleware
app.use(helmet());

// CORS middleware
app.use(corsMiddleware);

// Request logging
app.use(morgan(appConfig.nodeEnv === 'development' ? 'dev' : 'combined'));

// Body parsing middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Clerk authentication middleware (applies to all routes)
app.use(clerkAuthMiddleware);

// API routes
app.use('/api', routes);

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'ResearchHub API Server',
    version: '1.0.0',
    status: 'running'
  });
});

// Error handling middleware (must be last)
app.use(errorHandler);

// Start server
const PORT = appConfig.port;

app.listen(PORT, () => {
  console.log(`
╔═══════════════════════════════════════════════╗
║                                               ║
║       ResearchHub API Server                  ║
║                                               ║
║  Server running on: http://localhost:${PORT}    ║
║  Environment: ${appConfig.nodeEnv.padEnd(33)}║
║                                               ║
╚═══════════════════════════════════════════════╝
  `);
  
  if (!process.env.CLERK_SECRET_KEY || !process.env.CLERK_PUBLISHABLE_KEY) {
    console.warn('\n⚠️  WARNING: Clerk keys not configured!');
    console.warn('Please set CLERK_PUBLISHABLE_KEY and CLERK_SECRET_KEY in your .env file\n');
  }
});

export default app;

