import { Schema, model, type Document } from 'mongoose';

export interface LogDocument extends Document {
  action: string;
  userId?: string;
  serverId?: string;
  timestamp: Date;
}

const logSchema = new Schema<LogDocument>({
  action: { type: String, required: true },
  userId: { type: String },
  serverId: { type: String },
  timestamp: { type: Date, default: Date.now }
});

export const Log = model<LogDocument>('Log', logSchema);
