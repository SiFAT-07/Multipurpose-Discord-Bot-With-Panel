import type { Request, Response } from 'express';
import { Log } from '../models/Log.js';

export const listLogs = async (_req: Request, res: Response) => {
  const logs = await Log.find().sort({ timestamp: -1 }).limit(200).exec();
  return res.json(logs);
};
