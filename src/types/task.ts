import type { Status } from './board';
import type { User } from './user';

export interface Task {
  id: string;
  title: string;
  description: string;
  assignee?: User;
  status: Status;
  createdAt: string;
}
