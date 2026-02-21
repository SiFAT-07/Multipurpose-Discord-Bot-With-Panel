import { Router } from 'express';
import { createAnnouncement } from '../controllers/announcementController.js';
import { requireAuth } from '../middlewares/auth.js';
import { requireRole } from '../middlewares/role.js';

export const announcementRoutes = Router();

/**
 * POST /api/announcements
 * Body: { channelId, content, title, serverId }
 */
announcementRoutes.post('/', requireAuth, requireRole(['admin', 'super_admin']), createAnnouncement);
