import { HabitFrequency } from '../types';
import { Habit } from '../models/habit';
import * as userStreaksRepository from '../repositories/userStreaksRepository';

// Increment streaks after a habit log is added or updated
export async function incrementStreakAfterLogAdded(createdBy: string, habitId: string, date: Date) {
  try {
    const habit = await Habit.findById(habitId);
    if (!habit) return;

    const frequency = habit.frequency;
    const sectionKey = frequency.toLowerCase() as 'daily' | 'weekly' | 'monthly';

    // Increment the individual habit's current streak
    habit.currentStreak = (habit.currentStreak || 0) + 1;

    // Update habit's personal best if current streak exceeded it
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

// Decrement streaks after a habit log is removed
export async function decrementStreakAfterLogRemoved(createdBy: string, habitId: string) {
  try {
    const habit = await Habit.findById(habitId);
    if (!habit) return;

    const frequency = habit.frequency;
    const sectionKey = frequency.toLowerCase() as 'daily' | 'weekly' | 'monthly';

    // Decrement the individual habit's current streak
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

// Export streak info for API
export async function getStreaksForUser(createdBy: string) {
  return userStreaksRepository.getStreaksByCreatedBy(createdBy);
}
