import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import type { Observable } from 'rxjs';

import { API_ENDPOINTS } from '@core/constants/api-endpoints';
import { queryParams } from '@core/utils/query-params.util';
import type {
  DiplomaGetAllQuery,
  DiplomaGetAllResponse,
  DiplomaCreateRequest,
  DiplomaCreateResponse,
  DiplomaGetByIdResponse,
  DiplomaUpdateRequest,
  DiplomaUpdateResponse,
  DiplomaDeleteResponse,
} from '@dashboard/contracts';
import { environment } from '@env/environment';
@Injectable({ providedIn: 'root' })
export class DiplomaService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  getAll(query: DiplomaGetAllQuery = {}): Observable<DiplomaGetAllResponse> {
    return this.http.get<DiplomaGetAllResponse>(this.baseUrl + API_ENDPOINTS.diplomas.getAll, {
      params: queryParams(query),
    });
  }
  create(request: DiplomaCreateRequest): Observable<DiplomaCreateResponse> {
    return this.http.post<DiplomaCreateResponse>(this.baseUrl + API_ENDPOINTS.diplomas.create, request);
  }
  getById(id: string): Observable<DiplomaGetByIdResponse> {
    return this.http.get<DiplomaGetByIdResponse>(this.baseUrl + API_ENDPOINTS.diplomas.getById(id));
  }
  update(id: string, request: DiplomaUpdateRequest): Observable<DiplomaUpdateResponse> {
    return this.http.put<DiplomaUpdateResponse>(this.baseUrl + API_ENDPOINTS.diplomas.update(id), request);
  }
  delete(id: string): Observable<DiplomaDeleteResponse> {
    return this.http.delete<DiplomaDeleteResponse>(this.baseUrl + API_ENDPOINTS.diplomas.delete(id));
  }
}
