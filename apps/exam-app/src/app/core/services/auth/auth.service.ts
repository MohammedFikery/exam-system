import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';

import { API_ENDPOINTS } from '../../constants/api-endpoints';

import type { ConfirmEmailVerificationRequest } from '../../../features/auth/models/confirm-email-verification-request.model';
import type { ConfirmEmailVerificationResponse } from '../../../features/auth/models/ConfirmEmailVerificationResponse';

import type { ForgotPasswordRequest } from '../../../features/auth/models/forgot-password-request.model';
import type { LoginRequest } from '../../../features/auth/models/login-request.model';
import type { LoginApiResponse } from '../../../features/auth/models/login-response.model';

import type { RegisterRequest } from '../../../features/auth/models/register-request.model';
import type { RegisterResponse } from '../../../features/auth/models/RegisterResponse';

import type { ResetPasswordRequest } from '../../../features/auth/models/reset-password-request.model';
import type { ResetPasswordResponse } from '../../../features/auth/models/reset-password-response.model';

import type { SendEmailVerificationRequest } from '../../../features/auth/models/send-email-verification-request.model';
import type { SendEmailVerificationResponse } from '../../../features/auth/models/send-email-verification-response.model';
import { trackRequest, type RequestOptions } from '../share/request-lifecycle';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = environment.apiBaseUrl;

  sendEmailVerification(request: SendEmailVerificationRequest, options?: RequestOptions): Observable<SendEmailVerificationResponse> {
    return this.post<SendEmailVerificationResponse>(API_ENDPOINTS.auth.sendEmailVerification, request, options);
  }

  confirmEmailVerification(request: ConfirmEmailVerificationRequest, options?: RequestOptions): Observable<ConfirmEmailVerificationResponse> {
    return this.post<ConfirmEmailVerificationResponse>(API_ENDPOINTS.auth.confirmEmailVerification, request, options);
  }

  register(request: RegisterRequest, options?: RequestOptions): Observable<RegisterResponse> {
    return this.post<RegisterResponse>(API_ENDPOINTS.auth.register, request, options);
  }

  login(request: LoginRequest, options?: RequestOptions): Observable<LoginApiResponse> {
    return this.post<LoginApiResponse>(API_ENDPOINTS.auth.login, request, options);
  }

  forgotPassword(request: ForgotPasswordRequest, options?: RequestOptions): Observable<unknown> {
    return this.post<unknown>(API_ENDPOINTS.auth.forgotPassword, request, options);
  }

  resetPassword(request: ResetPasswordRequest, options?: RequestOptions): Observable<ResetPasswordResponse> {
    return this.post<ResetPasswordResponse>(API_ENDPOINTS.auth.resetPassword, request, options);
  }

  private post<T>(endpoint: string, request: object, options?: RequestOptions): Observable<T> {
    return trackRequest(this.http.post<T>(`${this.baseUrl}${endpoint}`, request), options);
  }
}
