import { Routine, type RoutineDocument, type RoutineType } from '../models/Routine.js';

export const getLatestRoutine = async (
  type: RoutineType,
  serverId?: string,
): Promise<RoutineDocument | null> => {
  return Routine.findOne({ type, ...(serverId ? { serverId } : {}) }).sort({ updatedAt: -1 }).exec();
};

export const createRoutine = async (data: {
  type: RoutineType;
  content?: string;
  pdfUrl?: string;
  extractedText?: string;
  serverId?: string;
}): Promise<RoutineDocument> => {
  return Routine.create(data);
};
