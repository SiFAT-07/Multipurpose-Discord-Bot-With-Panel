import { Router } from 'express';
import { listLogs } from '../controllers/logController.js';
import { requireAuth } from '../middlewares/auth.js';

export const logRoutes = Router();

/**
 * GET /api/logs
 */
logRoutes.get('/', requireAuth, listLogs);
