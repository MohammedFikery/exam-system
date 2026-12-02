import type { RegisteredUser } from '@auth/contracts';

export interface AuthSession {
  token: string;
  user: RegisteredUser;
}
