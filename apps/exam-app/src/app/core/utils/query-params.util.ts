import { HttpParams } from '@angular/common/http';

export function queryParams(query: object): HttpParams {
  let params = new HttpParams();

  for (const [key, value] of Object.entries(query)) {
    if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
      params = params.set(key, value);
    }
  }

  return params;
}
