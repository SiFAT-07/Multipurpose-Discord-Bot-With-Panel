import { Router } from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs/promises';
import { requireAuth } from '../middlewares/auth.js';
import { requireRole } from '../middlewares/role.js';
import { uploadRoutine } from '../controllers/routineController.js';
import { uploadNotice } from '../controllers/noticeController.js';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 }
});

const ensureUploadDir = async () => {
  const uploadDir = path.resolve('uploads');
  await fs.mkdir(uploadDir, { recursive: true });
  return uploadDir;
};

const attachFilename = async (req: any, _res: any, next: any) => {
  if (!req.file) {
    return next();
  }
  const uploadDir = await ensureUploadDir();
  const filename = `${Date.now()}-${req.file.originalname}`.replace(/\s+/g, '_');
  const fullPath = path.join(uploadDir, filename);
  await fs.writeFile(fullPath, req.file.buffer);
  req.file.filename = filename;
  next();
};

export const uploadRoutes = Router();

/**
 * POST /api/uploads/routines
 * FormData: file, type, content, serverId
 */
uploadRoutes.post(
  '/routines',
  requireAuth,
  requireRole(['admin', 'super_admin']),
  upload.single('file'),
  attachFilename,
  uploadRoutine,
);

/**
 * POST /api/uploads/notices
 * FormData: file, title, content, serverId
 */
uploadRoutes.post(
  '/notices',
  requireAuth,
  requireRole(['admin', 'super_admin']),
  upload.single('file'),
  attachFilename,
  uploadNotice,
);
