import { UserStreaks, IUserStreaks, ISectionStreak } from '../models/userStreaks';

export async function findOrCreateByCreatedBy(createdBy: string): Promise<IUserStreaks> {
  let userStreaks = await UserStreaks.findOne({ createdBy });

  if (!userStreaks) {
    userStreaks = await UserStreaks.create({
      createdBy,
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
  createdBy: string,
  section: 'daily' | 'weekly' | 'monthly',
  streakUpdate: Partial<ISectionStreak>
): Promise<IUserStreaks | null> {
  return UserStreaks.findOneAndUpdate({ createdBy }, { $set: { [`streaks.${section}`]: streakUpdate } }, { new: true });
}

export async function getStreaksByCreatedBy(createdBy: string): Promise<IUserStreaks | null> {
  return UserStreaks.findOne({ createdBy });
}

export async function incrementCurrentStreak(
  createdBy: string,
  section: 'daily' | 'weekly' | 'monthly'
): Promise<IUserStreaks | null> {
  return UserStreaks.findOneAndUpdate(
    { createdBy },
    {
      $inc: { [`streaks.${section}.currentStreak`]: 1 },
    },
    { new: true }
  );
}

export async function resetCurrentStreak(
  createdBy: string,
  section: 'daily' | 'weekly' | 'monthly'
): Promise<IUserStreaks | null> {
  return UserStreaks.findOneAndUpdate(
    { createdBy },
    {
      $set: { [`streaks.${section}.currentStreak`]: 0 },
    },
    { new: true }
  );
}

export async function updatePersonalBestIfNeeded(
  createdBy: string,
  section: 'daily' | 'weekly' | 'monthly',
  currentStreak: number
): Promise<IUserStreaks | null> {
  const userStreaks = await UserStreaks.findOne({ createdBy });

  if (!userStreaks) return null;

  const sectionStreaks = userStreaks.streaks[section];
  const newPersonalBest = Math.max(sectionStreaks.personalBest, currentStreak);

  if (newPersonalBest > sectionStreaks.personalBest) {
    return UserStreaks.findOneAndUpdate(
      { createdBy },
      {
        $set: { [`streaks.${section}.personalBest`]: newPersonalBest },
      },
      { new: true }
    );
  }

  return userStreaks;
}
