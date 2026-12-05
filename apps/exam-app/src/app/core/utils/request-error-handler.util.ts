import { HttpErrorResponse } from '@angular/common/http';
import { ErrorHandler, inject } from '@angular/core';

export function injectRequestErrorHandler(): (error: unknown, onFailure?: () => void) => void {
  const errorHandler = inject(ErrorHandler);

  return (error, onFailure) => {
    onFailure?.();

    // HTTP failures are already reported by the interceptor.
    if (!(error instanceof HttpErrorResponse)) {
      errorHandler.handleError(error);
    }
  };
}
