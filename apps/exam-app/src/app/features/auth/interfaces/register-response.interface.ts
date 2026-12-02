import type { RegisteredUser } from './registered-user.interface';

export interface RegisterResponse {
  user: RegisteredUser;
  token: string;
}
