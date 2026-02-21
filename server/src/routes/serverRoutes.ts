import { Router } from 'express';
import { listServers } from '../controllers/serverController.js';
import { requireAuth } from '../middlewares/auth.js';

export const serverRoutes = Router();

/**
 * GET /api/servers
 */
serverRoutes.get('/', requireAuth, listServers);
