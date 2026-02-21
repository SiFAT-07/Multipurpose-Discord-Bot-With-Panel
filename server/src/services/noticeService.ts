import { Notice, type NoticeDocument } from '../models/Notice.js';

export const getLatestNotice = async (serverId?: string): Promise<NoticeDocument | null> => {
  return Notice.findOne({ ...(serverId ? { serverId } : {}) }).sort({ updatedAt: -1 }).exec();
};

export const createNotice = async (data: {
  title: string;
  content?: string;
  pdfUrl?: string;
  extractedText?: string;
  serverId?: string;
}): Promise<NoticeDocument> => {
  return Notice.create(data);
};
