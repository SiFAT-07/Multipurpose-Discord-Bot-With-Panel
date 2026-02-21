import type { Request, Response } from 'express';
import { createNotice, getLatestNotice } from '../services/noticeService.js';
import { extractPdfText } from '../services/pdfService.js';
import { writeLog } from '../services/logService.js';

export const getNotice = async (req: Request, res: Response) => {
  const notice = await getLatestNotice(req.query.serverId as string);
  return res.json(notice);
};

export const uploadNotice = async (req: Request, res: Response) => {
  const { title, content, serverId } = req.body as { title: string; content?: string; serverId?: string };
  const file = req.file;

  let extractedText = '';
  let pdfUrl = '';
  if (file) {
    extractedText = await extractPdfText(file.buffer);
    pdfUrl = `/uploads/${file.filename}`;
  }

  const notice = await createNotice({ title, content, pdfUrl, extractedText, serverId });
  await writeLog('upload_notice', req.user?.userId, serverId);

  return res.status(201).json(notice);
};
