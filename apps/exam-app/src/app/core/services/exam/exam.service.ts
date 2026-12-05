import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import type { Observable } from 'rxjs';

import { API_ENDPOINTS } from '@core/constants/api-endpoints';
import { queryParams } from '@core/utils/query-params.util';
import type {
  ExamGetAllQuery,
  ExamGetAllResponse,
  ExamCreateRequest,
  ExamCreateResponse,
  ExamGetByIdResponse,
  ExamUpdateRequest,
  ExamUpdateResponse,
  ExamDeleteResponse,
} from '@dashboard/contracts';
import { environment } from '@env/environment';
@Injectable({ providedIn: 'root' })
export class ExamService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  getAll(query: ExamGetAllQuery = {}): Observable<ExamGetAllResponse> {
    return this.http.get<ExamGetAllResponse>(this.baseUrl + API_ENDPOINTS.exams.getAll, { params: queryParams(query) });
  }
  create(request: ExamCreateRequest): Observable<ExamCreateResponse> {
    return this.http.post<ExamCreateResponse>(this.baseUrl + API_ENDPOINTS.exams.create, request);
  }
  getById(id: string): Observable<ExamGetByIdResponse> {
    return this.http.get<ExamGetByIdResponse>(this.baseUrl + API_ENDPOINTS.exams.getById(id));
  }
  update(id: string, request: ExamUpdateRequest): Observable<ExamUpdateResponse> {
    return this.http.put<ExamUpdateResponse>(this.baseUrl + API_ENDPOINTS.exams.update(id), request);
  }
  delete(id: string): Observable<ExamDeleteResponse> {
    return this.http.delete<ExamDeleteResponse>(this.baseUrl + API_ENDPOINTS.exams.delete(id));
  }
}
