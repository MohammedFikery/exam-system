import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { environment } from '../../../environments/environment';
import { AuthStateService } from '../services/auth/auth-state.service';

const publicEndpoints = new Set([
  '/api/auth/login',
  '/api/auth/register',
  '/api/auth/send-email-verification',
  '/api/auth/confirm-email-verification',
  '/api/auth/forgot-password',
  '/api/auth/reset-password',
]);

export const authInterceptor: HttpInterceptorFn = (request, next) => {
  const authState = inject(AuthStateService);
  const token = authState.getValidToken();

  if (!token) {
    return next(request);
  }

  const apiUrl = new URL(environment.apiBaseUrl);
  const requestUrl = new URL(request.url, apiUrl);

  const isOwnApi = requestUrl.origin === apiUrl.origin && requestUrl.pathname.startsWith('/api/');

  if (!isOwnApi || publicEndpoints.has(requestUrl.pathname)) {
    return next(request);
  }

  return next(
    request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    }),
  );
};
