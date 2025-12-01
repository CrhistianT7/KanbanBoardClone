import type { Task } from '../../types/task';

export interface TaskCardProps {
  task: Task;
  deleteTask: (taskId: Task['id']) => void;
  updateTask: (taskId: Task['id'], description: string) => void;
}
