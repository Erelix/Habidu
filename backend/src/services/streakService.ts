import { HabitFrequency } from '../types';
import { Habit } from '../models/habit';
import * as userStreaksRepository from '../repositories/userStreaksRepository';

export async function incrementStreakAfterLogAdded(createdBy: string, habitId: string, date: Date, logValue: number) {
  try {
    const habit = await Habit.findById(habitId);
    if (!habit) return;

    if (logValue < habit.targetValue) {
      return;
    }

    const frequency = habit.frequency;
    const sectionKey = frequency.toLowerCase() as 'daily' | 'weekly' | 'monthly';

    // Individual habit's streak increment
    habit.currentStreak = (habit.currentStreak || 0) + 1;

    // PR
    if (habit.currentStreak > habit.personalBest) {
      habit.personalBest = habit.currentStreak;
    }

    await habit.save();

    // Also update the frequency-level streak in UserStreaks
    const userStreaks = await userStreaksRepository.findOrCreateByCreatedBy(createdBy);
    const newStreakValue = (userStreaks.streaks[sectionKey]?.currentStreak || 0) + 1;

    await userStreaksRepository.updateStreakForSection(createdBy, sectionKey, {
      currentStreak: newStreakValue,
      personalBest: Math.max(userStreaks.streaks[sectionKey]?.personalBest || 0, newStreakValue),
      lastLogDate: date,
    });
  } catch (error) {
    console.error('Error in incrementStreakAfterLogAdded:', error);
  }
}

export async function decrementStreakAfterLogRemoved(createdBy: string, habitId: string) {
  try {
    const habit = await Habit.findById(habitId);
    if (!habit) return;

    const frequency = habit.frequency;
    const sectionKey = frequency.toLowerCase() as 'daily' | 'weekly' | 'monthly';

    // Decrement individual habit's streak
    habit.currentStreak = Math.max(0, (habit.currentStreak || 0) - 1);

    await habit.save();

    // Also update the frequency-level streak in UserStreaks
    const userStreaks = await userStreaksRepository.findOrCreateByCreatedBy(createdBy);
    const newStreakValue = Math.max(0, (userStreaks.streaks[sectionKey]?.currentStreak || 0) - 1);

    await userStreaksRepository.updateStreakForSection(createdBy, sectionKey, {
      currentStreak: newStreakValue,
      personalBest: userStreaks.streaks[sectionKey]?.personalBest || 0,
    });
  } catch (error) {
    console.error('Error in decrementStreakAfterLogRemoved:', error);
  }
}

export async function getStreaksForUser(createdBy: string) {
  return userStreaksRepository.getStreaksByCreatedBy(createdBy);
}
