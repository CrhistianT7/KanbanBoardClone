import type { Task } from '../../types/task';
import type { User } from '../../types/user';

export interface TaskCardProps {
  task: Task;
  deleteTask: (taskId: Task['id']) => void;
  updateTask: (taskId: Task['id'], description: string) => void;
  updateAssignee: (taskId: Task['id'], assignee?: User) => void;
}
