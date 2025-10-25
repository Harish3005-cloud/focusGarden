import mongoose, { Schema, Document, Model, Types } from 'mongoose';

export interface IStudySession extends Document {
  duration: number;
  stressAlerts: number;
  focusAlerts: number;
  userId: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const StudySessionSchema = new Schema<IStudySession>(
  {
    duration: { type: Number, required: true },
    stressAlerts: { type: Number, default: 0 },
    focusAlerts: { type: Number, default: 0 },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  },
  { timestamps: true }
);

export const StudySession: Model<IStudySession> =
  mongoose.models.StudySession || mongoose.model<IStudySession>('StudySession', StudySessionSchema);
export default StudySession;
