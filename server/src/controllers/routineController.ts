import type { Request, Response } from 'express';
import { createRoutine, getLatestRoutine } from '../services/routineService.js';
import { extractPdfText } from '../services/pdfService.js';
import { writeLog } from '../services/logService.js';

export const getRoutine = async (req: Request, res: Response) => {
  const routine = await getLatestRoutine(req.params.type as 'mid' | 'final', req.query.serverId as string);
  return res.json(routine);
};

export const uploadRoutine = async (req: Request, res: Response) => {
  const { type, content, serverId } = req.body as { type: 'mid' | 'final'; content?: string; serverId?: string };
  const file = req.file;

  let extractedText = '';
  let pdfUrl = '';
  if (file) {
    extractedText = await extractPdfText(file.buffer);
    pdfUrl = `/uploads/${file.filename}`;
  }

  const routine = await createRoutine({ type, content, pdfUrl, extractedText, serverId });
  await writeLog(`upload_routine_${type}`, req.user?.userId, serverId);

  return res.status(201).json(routine);
};
