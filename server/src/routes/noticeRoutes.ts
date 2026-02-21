import { Router } from 'express';
import { getNotice } from '../controllers/noticeController.js';

export const noticeRoutes = Router();

/**
 * GET /api/notices/latest
 */
noticeRoutes.get('/latest', getNotice);
