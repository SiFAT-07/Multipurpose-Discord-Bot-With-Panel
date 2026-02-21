import type { Request, Response } from 'express';
import { Server } from '../models/Server.js';

export const listServers = async (_req: Request, res: Response) => {
  const servers = await Server.find().sort({ name: 1 }).exec();
  return res.json(servers);
};
