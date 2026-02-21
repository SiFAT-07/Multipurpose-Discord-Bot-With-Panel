import { Schema, model, type Document } from 'mongoose';

export interface AnnouncementDocument extends Document {
  title: string;
  content: string;
  channelId: string;
  serverId: string;
  createdBy: string;
}

const announcementSchema = new Schema<AnnouncementDocument>(
  {
    title: { type: String, required: true },
    content: { type: String, required: true },
    channelId: { type: String, required: true },
    serverId: { type: String, required: true },
    createdBy: { type: String, required: true }
  },
  { timestamps: true }
);

export const Announcement = model<AnnouncementDocument>('Announcement', announcementSchema);
