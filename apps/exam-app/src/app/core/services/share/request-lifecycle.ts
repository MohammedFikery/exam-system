import { HttpParams } from '@angular/common/http';
import type { DestroyRef, WritableSignal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { defer, finalize, type Observable } from 'rxjs';

export interface RequestOptions {
  destroyRef: DestroyRef;
  pending: WritableSignal<boolean>;
}

export function trackRequest<T>(source: Observable<T>, options?: RequestOptions): Observable<T> {
  if (!options) {
    return source;
  }

  const { destroyRef, pending } = options;

  return defer(() => {
    pending.set(true);
    return source.pipe(finalize(() => pending.set(false)));
  }).pipe(takeUntilDestroyed(destroyRef));
}

export function queryParams(query: object): HttpParams {
  let params = new HttpParams();

  for (const [key, value] of Object.entries(query)) {
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      params = params.set(key, value);
    }
  }

  return params;
}
