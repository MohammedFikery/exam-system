import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { type RequestOptions, trackRequest, queryParams } from '../share/request-lifecycle';
import type {
  QuestionGetByExamQuery,
  QuestionGetByExamResponse,
  QuestionCreateForExamRequest,
  QuestionCreateForExamResponse,
  QuestionBulkRequest,
  QuestionBulkResponse,
  QuestionCreateRequest,
  QuestionCreateResponse,
  QuestionGetByIdResponse,
  QuestionUpdateRequest,
  QuestionUpdateResponse,
  QuestionDeleteResponse,
} from '../../../features/dashboard/models/question-api.model';
@Injectable({ providedIn: 'root' })
export class QuestionService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  getByExam(id: string, query: QuestionGetByExamQuery = {}, options?: RequestOptions): Observable<QuestionGetByExamResponse> {
    return trackRequest(this.http.get<QuestionGetByExamResponse>(this.baseUrl + API_ENDPOINTS.questions.getByExam(id), { params: queryParams(query) }), options);
  }
  createForExam(id: string, request: QuestionCreateForExamRequest, options?: RequestOptions): Observable<QuestionCreateForExamResponse> {
    return trackRequest(this.http.post<QuestionCreateForExamResponse>(this.baseUrl + API_ENDPOINTS.questions.createForExam(id), request), options);
  }
  bulk(id: string, request: QuestionBulkRequest, options?: RequestOptions): Observable<QuestionBulkResponse> {
    return trackRequest(this.http.post<QuestionBulkResponse>(this.baseUrl + API_ENDPOINTS.questions.bulk(id), request), options);
  }
  create(request: QuestionCreateRequest, options?: RequestOptions): Observable<QuestionCreateResponse> {
    return trackRequest(this.http.post<QuestionCreateResponse>(this.baseUrl + API_ENDPOINTS.questions.create, request), options);
  }
  getById(id: string, options?: RequestOptions): Observable<QuestionGetByIdResponse> {
    return trackRequest(this.http.get<QuestionGetByIdResponse>(this.baseUrl + API_ENDPOINTS.questions.getById(id)), options);
  }
  update(id: string, request: QuestionUpdateRequest, options?: RequestOptions): Observable<QuestionUpdateResponse> {
    return trackRequest(this.http.put<QuestionUpdateResponse>(this.baseUrl + API_ENDPOINTS.questions.update(id), request), options);
  }
  delete(id: string, options?: RequestOptions): Observable<QuestionDeleteResponse> {
    return trackRequest(this.http.delete<QuestionDeleteResponse>(this.baseUrl + API_ENDPOINTS.questions.delete(id)), options);
  }
}
