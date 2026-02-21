import { Schema, model, type Document } from 'mongoose';

export type UserRole = 'super_admin' | 'admin';

export interface UserDocument extends Document {
  email: string;
  password: string;
  role: UserRole;
}

const userSchema = new Schema<UserDocument>(
  {
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ['super_admin', 'admin'], default: 'admin' }
  },
  { timestamps: true }
);

export const User = model<UserDocument>('User', userSchema);
