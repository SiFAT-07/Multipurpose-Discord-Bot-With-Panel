import { Router } from 'express';
import { login } from '../controllers/authController.js';

export const authRoutes = Router();

/**
 * POST /api/auth/login
 * Body: { email, password }
 */
authRoutes.post('/login', login);
