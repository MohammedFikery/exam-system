import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import type { Observable } from 'rxjs';

import { API_ENDPOINTS } from '@core/constants/api-endpoints';
import { queryParams } from '@core/utils/query-params.util';
import type {
  SubmissionGetAllQuery,
  SubmissionGetAllResponse,
  SubmissionCreateRequest,
  SubmissionCreateResponse,
  SubmissionGetByIdResponse,
} from '@dashboard/contracts';
import { environment } from '@env/environment';
@Injectable({ providedIn: 'root' })
export class SubmissionService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  getAll(query: SubmissionGetAllQuery = {}): Observable<SubmissionGetAllResponse> {
    return this.http.get<SubmissionGetAllResponse>(this.baseUrl + API_ENDPOINTS.submissions.getAll, { params: queryParams(query) });
  }
  create(request: SubmissionCreateRequest): Observable<SubmissionCreateResponse> {
    return this.http.post<SubmissionCreateResponse>(this.baseUrl + API_ENDPOINTS.submissions.create, request);
  }
  getById(id: string): Observable<SubmissionGetByIdResponse> {
    return this.http.get<SubmissionGetByIdResponse>(this.baseUrl + API_ENDPOINTS.submissions.getById(id));
  }
}
