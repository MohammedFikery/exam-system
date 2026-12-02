import type { LoginResponse } from './login-response.interface';

export interface LoginApiResponse {
  status: boolean;
  code: number;
  payload: LoginResponse;
}
