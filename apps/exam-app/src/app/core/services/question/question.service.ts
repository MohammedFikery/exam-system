import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import type { Observable } from 'rxjs';

import { API_ENDPOINTS } from '@core/constants/api-endpoints';
import { queryParams } from '@core/utils/query-params.util';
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
} from '@dashboard/contracts';
import { environment } from '@env/environment';
@Injectable({ providedIn: 'root' })
export class QuestionService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  getByExam(id: string, query: QuestionGetByExamQuery = {}): Observable<QuestionGetByExamResponse> {
    return this.http.get<QuestionGetByExamResponse>(this.baseUrl + API_ENDPOINTS.questions.getByExam(id), {
      params: queryParams(query),
    });
  }
  createForExam(id: string, request: QuestionCreateForExamRequest): Observable<QuestionCreateForExamResponse> {
    return this.http.post<QuestionCreateForExamResponse>(this.baseUrl + API_ENDPOINTS.questions.createForExam(id), request);
  }
  bulk(id: string, request: QuestionBulkRequest): Observable<QuestionBulkResponse> {
    return this.http.post<QuestionBulkResponse>(this.baseUrl + API_ENDPOINTS.questions.bulk(id), request);
  }
  create(request: QuestionCreateRequest): Observable<QuestionCreateResponse> {
    return this.http.post<QuestionCreateResponse>(this.baseUrl + API_ENDPOINTS.questions.create, request);
  }
  getById(id: string): Observable<QuestionGetByIdResponse> {
    return this.http.get<QuestionGetByIdResponse>(this.baseUrl + API_ENDPOINTS.questions.getById(id));
  }
  update(id: string, request: QuestionUpdateRequest): Observable<QuestionUpdateResponse> {
    return this.http.put<QuestionUpdateResponse>(this.baseUrl + API_ENDPOINTS.questions.update(id), request);
  }
  delete(id: string): Observable<QuestionDeleteResponse> {
    return this.http.delete<QuestionDeleteResponse>(this.baseUrl + API_ENDPOINTS.questions.delete(id));
  }
}
