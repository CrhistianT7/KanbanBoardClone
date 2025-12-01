import type { Column, Status } from '../types/board';
import type { Role, User } from '../types/user';

export const STORAGE_KEY = 'kanban_board_data';
export const ROLES: Role[] = ['developer', 'QA'] as const;
export const ROLE_RULES: Record<Role, Record<Status, Status[]>> = {
  developer: {
    backlog: ['inProgress'],
    inProgress: ['backlog', 'qa'],
    qa: [],
    done: []
  },
  QA: {
    backlog: [],
    inProgress: [],
    qa: ['done'],
    done: []
  }
};
export const COLUMNS: Column[] = [
  { key: 'backlog', title: 'Backlog' },
  { key: 'inProgress', title: 'In Progress' },
  { key: 'qa', title: 'QA' },
  { key: 'done', title: 'Done' }
];
export const USERS: User[] = [
  { id: 'u1', name: 'Alice', role: 'developer' },
  { id: 'u2', name: 'Bob', role: 'developer' },
  { id: 'u3', name: 'Charlie', role: 'QA' },
  { id: 'u4', name: 'Diana', role: 'QA' }
];
