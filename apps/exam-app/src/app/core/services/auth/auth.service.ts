import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { environment } from '../../../../environments/environment';

import { API_ENDPOINTS } from '../../constants/api-endpoints';

import { ConfirmEmailVerificationRequest } from '../../../features/auth/models/confirm-email-verification-request.model';
import { ConfirmEmailVerificationResponse } from '../../../features/auth/models/ConfirmEmailVerificationResponse';

import { ForgotPasswordRequest } from '../../../features/auth/models/forgot-password-request.model';
import { LoginRequest } from '../../../features/auth/models/login-request.model';
import { LoginApiResponse } from '../../../features/auth/models/login-response.model';

import { RegisterRequest } from '../../../features/auth/models/register-request.model';
import { RegisterResponse } from '../../../features/auth/models/RegisterResponse';

import { ResetPasswordRequest } from '../../../features/auth/models/reset-password-request.model';
import { ResetPasswordResponse } from '../../../features/auth/models/reset-password-response.model';

import { SendEmailVerificationRequest } from '../../../features/auth/models/send-email-verification-request.model';
import { SendEmailVerificationResponse } from '../../../features/auth/models/send-email-verification-response.model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = environment.apiBaseUrl;

  sendEmailVerification(request: SendEmailVerificationRequest): Observable<SendEmailVerificationResponse> {
    return this.http.post<SendEmailVerificationResponse>(`${this.baseUrl}${API_ENDPOINTS.auth.sendEmailVerification}`, request);
  }

  confirmEmailVerification(request: ConfirmEmailVerificationRequest): Observable<ConfirmEmailVerificationResponse> {
    return this.http.post<ConfirmEmailVerificationResponse>(`${this.baseUrl}${API_ENDPOINTS.auth.confirmEmailVerification}`, request);
  }

  register(request: RegisterRequest): Observable<RegisterResponse> {
    return this.http.post<RegisterResponse>(`${this.baseUrl}${API_ENDPOINTS.auth.register}`, request);
  }

  login(request: LoginRequest): Observable<LoginApiResponse> {
    return this.http.post<LoginApiResponse>(`${this.baseUrl}${API_ENDPOINTS.auth.login}`, request);
  }

  forgotPassword(request: ForgotPasswordRequest): Observable<unknown> {
    return this.http.post<unknown>(`${this.baseUrl}${API_ENDPOINTS.auth.forgotPassword}`, request);
  }

  resetPassword(request: ResetPasswordRequest): Observable<ResetPasswordResponse> {
    return this.http.post<ResetPasswordResponse>(`${this.baseUrl}${API_ENDPOINTS.auth.resetPassword}`, request);
  }
}
