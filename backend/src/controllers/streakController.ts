import { Request, Response } from 'express';
import * as streakService from '../services/streakService';

export const getStreaks = async (req: Request<object, object, object, { createdBy?: string }>, res: Response) => {
  try {
    const { createdBy } = req.query;

    if (!createdBy || typeof createdBy !== 'string') {
      return res.status(400).json({ error: 'createdBy parameter is required' });
    }

    const streaks = await streakService.getStreaksForUser(createdBy);

    if (!streaks) {
      return res.status(200).json({
        daily: { currentStreak: 0, personalBest: 0 },
        weekly: { currentStreak: 0, personalBest: 0 },
        monthly: { currentStreak: 0, personalBest: 0 },
      });
    }

    return res.status(200).json(streaks.streaks);
  } catch (error) {
    console.error('Error fetching streaks:', error);
    return res.status(500).json({ error: 'Failed to fetch streaks' });
  }
};
