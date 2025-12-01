export type Status = 'backlog' | 'inProgress' | 'qa' | 'done';
export type Column = {
  key: 'backlog' | 'inProgress' | 'qa' | 'done';
  title: string;
};
