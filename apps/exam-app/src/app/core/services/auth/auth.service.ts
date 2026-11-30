import { HttpClient } from '@angular/common/http';
import { DestroyRef, inject, Injectable, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { defer, finalize, Observable } from 'rxjs';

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

interface AuthRequestOptions {
  destroyRef: DestroyRef;
  pending: WritableSignal<boolean>;
}

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = environment.apiBaseUrl;

  sendEmailVerification(request: SendEmailVerificationRequest, options?: AuthRequestOptions): Observable<SendEmailVerificationResponse> {
    return this.post<SendEmailVerificationResponse>(API_ENDPOINTS.auth.sendEmailVerification, request, options);
  }

  confirmEmailVerification(request: ConfirmEmailVerificationRequest, options?: AuthRequestOptions): Observable<ConfirmEmailVerificationResponse> {
    return this.post<ConfirmEmailVerificationResponse>(API_ENDPOINTS.auth.confirmEmailVerification, request, options);
  }

  register(request: RegisterRequest, options?: AuthRequestOptions): Observable<RegisterResponse> {
    return this.post<RegisterResponse>(API_ENDPOINTS.auth.register, request, options);
  }

  login(request: LoginRequest, options?: AuthRequestOptions): Observable<LoginApiResponse> {
    return this.post<LoginApiResponse>(API_ENDPOINTS.auth.login, request, options);
  }

  forgotPassword(request: ForgotPasswordRequest, options?: AuthRequestOptions): Observable<unknown> {
    return this.post<unknown>(API_ENDPOINTS.auth.forgotPassword, request, options);
  }

  resetPassword(request: ResetPasswordRequest, options?: AuthRequestOptions): Observable<ResetPasswordResponse> {
    return this.post<ResetPasswordResponse>(API_ENDPOINTS.auth.resetPassword, request, options);
  }

  private post<T>(endpoint: string, request: object, options?: AuthRequestOptions): Observable<T> {
    const response$ = this.http.post<T>(`${this.baseUrl}${endpoint}`, request);

    if (!options) {
      return response$;
    }

    const { destroyRef, pending } = options;

    return defer(() => {
      pending.set(true);
      return response$.pipe(finalize(() => pending.set(false)));
    }).pipe(takeUntilDestroyed(destroyRef));
  }
}
