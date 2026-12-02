import { type HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';

import { defer, finalize } from 'rxjs';

import { LoadingService } from '@core/services/share/loading.service';

export const loadingInterceptor: HttpInterceptorFn = (request, next) => {
  const loadingService = inject(LoadingService);

  return defer(() => {
    loadingService.show();

    return next(request).pipe(finalize(() => loadingService.hide()));
  });
};
