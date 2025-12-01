import { STORAGE_KEY } from '../constants/constants';
import type { Task } from '../types/task';

export const loadTasks = (): Task[] => {
  try {
    const rawData = localStorage.getItem(STORAGE_KEY);
    if (!rawData) return [];
    return JSON.parse(rawData) as Task[];
  } catch (error) {
    console.error('Error loading tasks from storage:', error);
    return [];
  }
};

export const saveTasks = (tasks: Task[]): void => {
  try {
    const data = JSON.stringify(tasks);
    localStorage.setItem(STORAGE_KEY, data);
  } catch (error) {
    console.error('Error saving tasks to storage:', error);
  }
};
