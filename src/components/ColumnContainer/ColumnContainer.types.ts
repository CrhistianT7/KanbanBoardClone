import type { Column } from '../../types/board';
import type { Task } from '../../types/task';
import type { User } from '../../types/user';

export interface ColumnContainerProps {
  column: Column;
  createTask: (columnKey: Column['key']) => void;
  tasks: Task[];
  deleteTask: (taskId: Task['id']) => void;
  updateTask: (taskId: Task['id'], description: string) => void;
  updateAssignee: (taskId: Task['id'], assignee?: User) => void;
}
