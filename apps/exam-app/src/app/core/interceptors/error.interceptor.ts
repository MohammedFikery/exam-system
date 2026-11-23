import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { NotificationService } from '../services/notification.service';

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const notificationService = inject(NotificationService);

  return next(request).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        notificationService.error(getErrorMessage(error));
      }

      return throwError(() => error);
    }),
  );
};

function getErrorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return 'Unable to connect to the server. Please try again.';
  }

  const response: unknown = error.error;

  if (typeof response === 'string' && response.trim()) {
    return response;
  }

  if (response !== null && typeof response === 'object') {
    if ('message' in response && typeof response.message === 'string' && response.message.trim()) {
      return response.message;
    }

    if ('title' in response && typeof response.title === 'string' && response.title.trim()) {
      return response.title;
    }
  }

  switch (error.status) {
    case 400:
      return 'Invalid request. Please check your information.';
    case 401:
      return 'Unauthorized. Please check your credentials.';
    case 403:
      return 'You do not have permission to perform this action.';
    case 404:
      return 'The requested resource was not found.';
    case 409:
      return 'The requested operation conflicts with existing data.';
    case 429:
      return 'Too many requests. Please try again later.';
    default:
      return error.status >= 500 ? 'A server error occurred. Please try again later.' : 'Something went wrong. Please try again.';
  }
}
