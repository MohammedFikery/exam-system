import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { API_ENDPOINTS } from '../../constants/api-endpoints';
import { type RequestOptions, trackRequest, queryParams } from '../share/request-lifecycle';
import type {
  DiplomaGetAllQuery,
  DiplomaGetAllResponse,
  DiplomaCreateRequest,
  DiplomaCreateResponse,
  DiplomaGetByIdResponse,
  DiplomaUpdateRequest,
  DiplomaUpdateResponse,
  DiplomaDeleteResponse,
} from '../../../features/dashboard/models/diploma-api.model';
@Injectable({ providedIn: 'root' })
export class DiplomaService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = environment.apiBaseUrl;
  getAll(query: DiplomaGetAllQuery = {}, options?: RequestOptions): Observable<DiplomaGetAllResponse> {
    return trackRequest(this.http.get<DiplomaGetAllResponse>(this.baseUrl + API_ENDPOINTS.diplomas.getAll, { params: queryParams(query) }), options);
  }
  create(request: DiplomaCreateRequest, options?: RequestOptions): Observable<DiplomaCreateResponse> {
    return trackRequest(this.http.post<DiplomaCreateResponse>(this.baseUrl + API_ENDPOINTS.diplomas.create, request), options);
  }
  getById(id: string, options?: RequestOptions): Observable<DiplomaGetByIdResponse> {
    return trackRequest(this.http.get<DiplomaGetByIdResponse>(this.baseUrl + API_ENDPOINTS.diplomas.getById(id)), options);
  }
  update(id: string, request: DiplomaUpdateRequest, options?: RequestOptions): Observable<DiplomaUpdateResponse> {
    return trackRequest(this.http.put<DiplomaUpdateResponse>(this.baseUrl + API_ENDPOINTS.diplomas.update(id), request), options);
  }
  delete(id: string, options?: RequestOptions): Observable<DiplomaDeleteResponse> {
    return trackRequest(this.http.delete<DiplomaDeleteResponse>(this.baseUrl + API_ENDPOINTS.diplomas.delete(id)), options);
  }
}
