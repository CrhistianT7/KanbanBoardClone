export type Role = 'developer' | 'QA';

export interface User {
  id: string;
  name: string;
  role: Role;
}
