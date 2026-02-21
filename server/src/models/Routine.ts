import { Schema, model, type Document } from 'mongoose';

export type RoutineType = 'mid' | 'final';

export interface RoutineDocument extends Document {
  type: RoutineType;
  content?: string;
  pdfUrl?: string;
  extractedText?: string;
  serverId?: string;
  updatedAt: Date;
}

const routineSchema = new Schema<RoutineDocument>(
  {
    type: { type: String, enum: ['mid', 'final'], required: true },
    content: { type: String },
    pdfUrl: { type: String },
    extractedText: { type: String },
    serverId: { type: String }
  },
  { timestamps: true }
);

export const Routine = model<RoutineDocument>('Routine', routineSchema);
