import { Router } from 'express';
import { getRoutine } from '../controllers/routineController.js';

export const routineRoutes = Router();

/**
 * GET /api/routines/:type
 */
routineRoutes.get('/:type', getRoutine);
