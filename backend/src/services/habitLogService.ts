import * as habitLogRepository from '../repositories/habitLogRepository';
import * as streakService from './streakService';
import { Habit } from '../models/habit';
import { CreateHabitLogBody } from '../types';

export async function create(data: CreateHabitLogBody) {
  const log = await habitLogRepository.create(data);

  try {
    const habit = await Habit.findById(data.habitId);
    if (habit && habit.createdBy) {
      const date = new Date(data.date);
      date.setHours(0, 0, 0, 0);
      streakService.incrementStreakAfterLogAdded(habit.createdBy, data.habitId, date, data.value).catch((error) => {
        console.error('Error updating streaks:', error);
      });
    }
  } catch (error) {
    console.error('Error in streak update:', error);
  }

  return log;
}

export function findByHabitId(habitId: string, from?: Date, to?: Date) {
  return habitLogRepository.findByHabitId(habitId, from, to);
}

export function findOne(habitId: string, date: Date) {
  return habitLogRepository.findOne(habitId, date);
}

export async function update(id: string, value: number) {
  const log = await habitLogRepository.update(id, value);

  // Don't update streaks on edit - only on create/upsert of new logs
  return log;
}

export async function remove(id: string) {
  const log = await habitLogRepository.remove(id);

  if (log) {
    try {
      const habit = await Habit.findById(log.habitId);
      if (habit && habit.createdBy) {
        streakService.decrementStreakAfterLogRemoved(habit.createdBy, log.habitId.toString()).catch((error) => {
          console.error('Error updating streaks:', error);
        });
      }
    } catch (error) {
      console.error('Error in streak update:', error);
    }
  }

  return log;
}

export async function upsert(habitId: string, date: string, value: number) {
  // Check if log already exists before upserting
  const existingLog = await habitLogRepository.findOne(habitId, new Date(date));
  const isNewLog = !existingLog;

  const log = await habitLogRepository.upsert(habitId, date, value);

  // Only increment streak if this is a new log (not an edit)
  if (isNewLog) {
    try {
      const habit = await Habit.findById(habitId);
      if (habit && habit.createdBy) {
        const parsedDate = new Date(date);
        parsedDate.setHours(0, 0, 0, 0);
        streakService.incrementStreakAfterLogAdded(habit.createdBy, habitId, parsedDate, value).catch((error) => {
          console.error('Error updating streaks:', error);
        });
      }
    } catch (error) {
      console.error('Error in streak update:', error);
    }
  }

  return log;
}
