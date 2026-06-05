import { Types } from 'mongoose';
import { UserStreaks, IUserStreaks, ISectionStreak } from '../models/userStreaks';

export async function findOrCreateByUserId(userId: string): Promise<IUserStreaks> {
  let userStreaks = await UserStreaks.findOne({ userId });

  if (!userStreaks) {
    userStreaks = await UserStreaks.create({
      userId: new Types.ObjectId(userId),
      streaks: {
        daily: { currentStreak: 0, personalBest: 0 },
        weekly: { currentStreak: 0, personalBest: 0 },
        monthly: { currentStreak: 0, personalBest: 0 },
      },
    });
  }

  return userStreaks;
}

export async function updateStreakForSection(
  userId: string,
  section: 'daily' | 'weekly' | 'monthly',
  streakUpdate: Partial<ISectionStreak>
): Promise<IUserStreaks | null> {
  return UserStreaks.findOneAndUpdate(
    { userId: new Types.ObjectId(userId) },
    { $set: { [`streaks.${section}`]: streakUpdate } },
    { new: true }
  );
}

export async function getStreaksByUserId(userId: string): Promise<IUserStreaks | null> {
  return UserStreaks.findOne({ userId: new Types.ObjectId(userId) });
}

export async function incrementCurrentStreak(
  userId: string,
  section: 'daily' | 'weekly' | 'monthly'
): Promise<IUserStreaks | null> {
  return UserStreaks.findOneAndUpdate(
    { userId: new Types.ObjectId(userId) },
    {
      $inc: { [`streaks.${section}.currentStreak`]: 1 },
    },
    { new: true }
  );
}

export async function resetCurrentStreak(
  userId: string,
  section: 'daily' | 'weekly' | 'monthly'
): Promise<IUserStreaks | null> {
  return UserStreaks.findOneAndUpdate(
    { userId: new Types.ObjectId(userId) },
    {
      $set: { [`streaks.${section}.currentStreak`]: 0 },
    },
    { new: true }
  );
}

export async function updatePersonalBestIfNeeded(
  userId: string,
  section: 'daily' | 'weekly' | 'monthly',
  currentStreak: number
): Promise<IUserStreaks | null> {
  const userStreaks = await UserStreaks.findOne({ userId: new Types.ObjectId(userId) });

  if (!userStreaks) return null;

  const sectionStreaks = userStreaks.streaks[section];
  const newPersonalBest = Math.max(sectionStreaks.personalBest, currentStreak);

  if (newPersonalBest > sectionStreaks.personalBest) {
    return UserStreaks.findOneAndUpdate(
      { userId: new Types.ObjectId(userId) },
      {
        $set: { [`streaks.${section}.personalBest`]: newPersonalBest },
      },
      { new: true }
    );
  }

  return userStreaks;
}
