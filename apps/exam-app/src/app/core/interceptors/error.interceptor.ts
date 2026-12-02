import { HttpErrorResponse, type HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { catchError, throwError } from 'rxjs';

import { NotificationService } from '@core/services/share/notification.service';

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

  const backendMessage = extractMessage(response);

  if (backendMessage) {
    return backendMessage;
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

    case 422:
      return 'The submitted information is invalid.';

    case 429:
      return 'Too many requests. Please try again later.';

    default:
      return error.status >= 500 ? 'A server error occurred. Please try again later.' : 'Something went wrong. Please try again.';
  }
}

function extractMessage(response: unknown): string | null {
  if (typeof response === 'string') {
    const value = response.trim();

    if (!value) {
      return null;
    }

    try {
      return extractMessage(JSON.parse(value));
    } catch {
      return value;
    }
  }

  if (!isRecord(response)) {
    return null;
  }

  const directMessage = getNonEmptyString(response['message']);

  if (directMessage) {
    return directMessage;
  }

  const payload = response['payload'];

  if (isRecord(payload)) {
    const payloadMessage = getNonEmptyString(payload['message']);

    if (payloadMessage) {
      return payloadMessage;
    }
  }

  const title = getNonEmptyString(response['title']);

  if (title) {
    return title;
  }

  return null;
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function getNonEmptyString(value: unknown): string | null {
  if (typeof value !== 'string') {
    return null;
  }

  const message = value.trim();

  return message.length > 0 ? message : null;
}
