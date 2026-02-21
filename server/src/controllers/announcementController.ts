import type { Request, Response } from 'express';
import { z } from 'zod';
import { announceToChannel } from '../services/announcementService.js';
import { writeLog } from '../services/logService.js';

const announcementSchema = z.object({
  channelId: z.string().min(1),
  content: z.string().min(1),
  title: z.string().default('Announcement'),
  serverId: z.string().min(1)
});

export const createAnnouncement = async (req: Request, res: Response) => {
  const parsed = announcementSchema.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ errors: parsed.error.flatten().fieldErrors });
  }

  const announcement = await announceToChannel(
    { id: parsed.data.serverId },
    parsed.data.channelId,
    parsed.data.content,
    req.user?.userId ?? 'system',
    parsed.data.title,
  );

  await writeLog('create_announcement', req.user?.userId, parsed.data.serverId);

  return res.status(201).json(announcement);
};
