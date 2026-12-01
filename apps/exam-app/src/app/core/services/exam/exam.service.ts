import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { type RequestOptions, trackRequest, queryParams } from '../share/request-lifecycle';
import type {
  ExamGetAllQuery,
  ExamGetAllResponse,
  ExamCreateRequest,
  ExamCreateResponse,
  ExamGetByIdResponse,
  ExamUpdateRequest,
  ExamUpdateResponse,
  ExamDeleteResponse,
} from '../../../features/dashboard/models/exam-api.model';
@Injectable({ providedIn: 'root' })
export class ExamService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  getAll(query: ExamGetAllQuery = {}, options?: RequestOptions): Observable<ExamGetAllResponse> {
    return trackRequest(this.http.get<ExamGetAllResponse>(this.baseUrl + API_ENDPOINTS.exams.getAll, { params: queryParams(query) }), options);
  }
  create(request: ExamCreateRequest, options?: RequestOptions): Observable<ExamCreateResponse> {
    return trackRequest(this.http.post<ExamCreateResponse>(this.baseUrl + API_ENDPOINTS.exams.create, request), options);
  }
  getById(id: string, options?: RequestOptions): Observable<ExamGetByIdResponse> {
    return trackRequest(this.http.get<ExamGetByIdResponse>(this.baseUrl + API_ENDPOINTS.exams.getById(id)), options);
  }
  update(id: string, request: ExamUpdateRequest, options?: RequestOptions): Observable<ExamUpdateResponse> {
    return trackRequest(this.http.put<ExamUpdateResponse>(this.baseUrl + API_ENDPOINTS.exams.update(id), request), options);
  }
  delete(id: string, options?: RequestOptions): Observable<ExamDeleteResponse> {
    return trackRequest(this.http.delete<ExamDeleteResponse>(this.baseUrl + API_ENDPOINTS.exams.delete(id)), options);
  }
}
