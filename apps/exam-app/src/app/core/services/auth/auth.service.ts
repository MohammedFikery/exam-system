import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import type { Observable } from 'rxjs';

import type {
  ConfirmEmailVerificationRequest,
  ConfirmEmailVerificationResponse,
  ForgotPasswordRequest,
  LoginRequest,
  LoginApiResponse,
  RegisterRequest,
  RegisterResponse,
  ResetPasswordRequest,
  ResetPasswordResponse,
  SendEmailVerificationRequest,
  SendEmailVerificationResponse,
} from '@auth/contracts';
import { API_ENDPOINTS } from '@core/constants/api-endpoints';
import { environment } from '@env/environment';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = environment.apiBaseUrl;

  sendEmailVerification(request: SendEmailVerificationRequest): Observable<SendEmailVerificationResponse> {
    return this.http.post<SendEmailVerificationResponse>(this.baseUrl + API_ENDPOINTS.auth.sendEmailVerification, request);
  }

  confirmEmailVerification(request: ConfirmEmailVerificationRequest): Observable<ConfirmEmailVerificationResponse> {
    return this.http.post<ConfirmEmailVerificationResponse>(this.baseUrl + API_ENDPOINTS.auth.confirmEmailVerification, request);
  }

  register(request: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(this.baseUrl + API_ENDPOINTS.auth.register, request);
  }

  login(request: LoginRequest): Observable<LoginApiResponse> {
    return this.http.post<LoginApiResponse>(this.baseUrl + API_ENDPOINTS.auth.login, request);
  }

  forgotPassword(request: ForgotPasswordRequest): Observable<unknown> {
    return this.http.post<unknown>(this.baseUrl + API_ENDPOINTS.auth.forgotPassword, request);
  }

  resetPassword(request: ResetPasswordRequest): Observable<ResetPasswordResponse> {
    return this.http.post<ResetPasswordResponse>(this.baseUrl + API_ENDPOINTS.auth.resetPassword, request);
  }
}
