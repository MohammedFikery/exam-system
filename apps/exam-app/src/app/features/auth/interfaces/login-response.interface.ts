import type { RegisteredUser } from './registered-user.interface';

export interface LoginResponse {
  token: string;
  user: RegisteredUser;
}
