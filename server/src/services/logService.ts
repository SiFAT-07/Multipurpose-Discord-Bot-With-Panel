import { Log } from '../models/Log.js';

export const writeLog = async (action: string, userId?: string, serverId?: string) => {
  await Log.create({ action, userId, serverId, timestamp: new Date() });
};
