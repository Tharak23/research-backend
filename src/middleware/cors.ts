import cors from 'cors';
import { appConfig } from '../config/index.js';

export const corsMiddleware = cors({
  origin: appConfig.frontendUrl,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
});

