import { REST } from 'discord.js';
import { Announcement, type AnnouncementDocument } from '../models/Announcement.js';
import { env } from '../config/env.js';

const rest = new REST({ version: '10' }).setToken(env.DISCORD_TOKEN);

export const announceToChannel = async (
  guild: { id: string } | null,
  channelId: string,
  content: string,
  createdBy: string,
  title = 'Announcement',
): Promise<AnnouncementDocument> => {
  if (!guild) {
    throw new Error('Guild not available');
  }

  await rest.post(`/channels/${channelId}/messages`, { body: { content } });

  return Announcement.create({
    title,
    content,
    channelId,
    serverId: guild.id,
    createdBy
  });
};
