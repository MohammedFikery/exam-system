import { TranslateService } from '@ngx-translate/core';
import { HttpErrorResponse, type HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { catchError, throwError } from 'rxjs';

import { NotificationService } from '@core/services/share/notification.service';

export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const translate = inject(TranslateService);
  const notificationService = inject(NotificationService);

  return next(request).pipe(
    catchError((error: unknown) => {
      if (error instanceof HttpErrorResponse) {
        const message = error.status === 0 ? null : extractMessage(error.error);
        notificationService.error(message ?? translate.instant(getErrorMessage(error)));
      }

      return throwError(() => error);
    }),
  );
};

function getErrorMessage(error: HttpErrorResponse): string {
  if (error.status === 0) {
    return 'offline';
  }

  switch (error.status) {
    case 400:
      return 'badRequest';

    case 401:
      return 'unauthorized';

    case 403:
      return 'forbidden';

    case 404:
      return 'notFound';

    case 409:
      return 'conflict';

    case 422:
      return 'invalid';

    case 429:
      return 'limit';

    default:
      return error.status >= 500 ? 'server' : 'unknown';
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
