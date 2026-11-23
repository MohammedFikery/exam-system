import { RegisteredUser } from './RegisterResponse';

export interface LoginResponse {
  token: string;
  user: RegisteredUser;
}

export interface LoginApiResponse {
  status: boolean;
  code: number;
  payload: LoginResponse;
}
