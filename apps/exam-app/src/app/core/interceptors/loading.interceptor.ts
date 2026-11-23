import { HttpContextToken, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { defer, finalize } from 'rxjs';

import { LoadingService } from '../services/share/loading.service';

export const SKIP_GLOBAL_LOADING = new HttpContextToken<boolean>(() => false);

export const loadingInterceptor: HttpInterceptorFn = (request, next) => {
  const loadingService = inject(LoadingService);

  if (request.context.get(SKIP_GLOBAL_LOADING)) {
    return next(request);
  }

  return defer(() => {
    loadingService.show();

    return next(request).pipe(finalize(() => loadingService.hide()));
  });
};
