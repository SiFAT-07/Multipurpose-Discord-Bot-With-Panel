import { Schema, model, type Document } from 'mongoose';

export interface NoticeDocument extends Document {
  title: string;
  content?: string;
  pdfUrl?: string;
  extractedText?: string;
  serverId?: string;
  updatedAt: Date;
}

const noticeSchema = new Schema<NoticeDocument>(
  {
    title: { type: String, required: true },
    content: { type: String },
    pdfUrl: { type: String },
    extractedText: { type: String },
    serverId: { type: String }
  },
  { timestamps: true }
);

export const Notice = model<NoticeDocument>('Notice', noticeSchema);
