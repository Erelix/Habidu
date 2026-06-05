import { Schema, model, Document, Types } from 'mongoose';

export interface ISectionStreak {
  currentStreak: number;
  personalBest: number;
  lastLogDate?: Date;
}

export interface IUserStreaks extends Document {
  userId: Types.ObjectId;
  streaks: {
    daily: ISectionStreak;
    weekly: ISectionStreak;
    monthly: ISectionStreak;
  };
}

const SectionStreakSchema = new Schema<ISectionStreak>(
  {
    currentStreak: { type: Number, required: true, default: 0, min: 0 },
    personalBest: { type: Number, required: true, default: 0, min: 0 },
    lastLogDate: { type: Date, required: false },
  },
  { _id: false }
);

const UserStreaksSchema = new Schema<IUserStreaks>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    streaks: {
      daily: { type: SectionStreakSchema, required: true, default: { currentStreak: 0, personalBest: 0 } },
      weekly: { type: SectionStreakSchema, required: true, default: { currentStreak: 0, personalBest: 0 } },
      monthly: { type: SectionStreakSchema, required: true, default: { currentStreak: 0, personalBest: 0 } },
    },
  },
  { timestamps: true }
);

export const UserStreaks = model<IUserStreaks>('UserStreaks', UserStreaksSchema);
