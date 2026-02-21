import { Schema, model, type Document } from 'mongoose';

export interface ServerDocument extends Document {
  guildId: string;
  name: string;
  settings: {
    adminRoleId?: string;
    logChannelId?: string;
  };
}

const serverSchema = new Schema<ServerDocument>(
  {
    guildId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    settings: {
      adminRoleId: { type: String },
      logChannelId: { type: String }
    }
  },
  { timestamps: true }
);

export const Server = model<ServerDocument>('Server', serverSchema);
