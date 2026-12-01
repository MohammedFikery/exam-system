import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { type RequestOptions, trackRequest, queryParams } from '../share/request-lifecycle';
import type {
  SubmissionGetAllQuery,
  SubmissionGetAllResponse,
  SubmissionCreateRequest,
  SubmissionCreateResponse,
  SubmissionGetByIdResponse,
} from '../../../features/dashboard/models/submission-api.model';
@Injectable({ providedIn: 'root' })
export class SubmissionService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  getAll(query: SubmissionGetAllQuery = {}, options?: RequestOptions): Observable<SubmissionGetAllResponse> {
    return trackRequest(this.http.get<SubmissionGetAllResponse>(this.baseUrl + API_ENDPOINTS.submissions.getAll, { params: queryParams(query) }), options);
  }
  create(request: SubmissionCreateRequest, options?: RequestOptions): Observable<SubmissionCreateResponse> {
    return trackRequest(this.http.post<SubmissionCreateResponse>(this.baseUrl + API_ENDPOINTS.submissions.create, request), options);
  }
  getById(id: string, options?: RequestOptions): Observable<SubmissionGetByIdResponse> {
    return trackRequest(this.http.get<SubmissionGetByIdResponse>(this.baseUrl + API_ENDPOINTS.submissions.getById(id)), options);
  }
}
