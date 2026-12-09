import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

import { map, type Observable } from 'rxjs';

import { API_ENDPOINTS } from '@core/constants/api-endpoints';
import type { ApiResponse } from '@core/interfaces/api-response.interface';
import type { MessageResponse } from '@core/interfaces/message-response.interface';
import type { VerificationCodeResponse } from '@core/interfaces/verification-code-response.interface';
import { environment } from '@env/environment';

import type {
  ChangePasswordRequest,
  ConfirmEmailChangeRequest,
  ConfirmEmailChangeResponse,
  RequestEmailChange,
  UpdateProfileRequest,
  UserProfileResponse,
} from '../../../features/dashboard/pages/account-settings/contracts';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly http = inject(HttpClient);

  private readonly baseUrl = environment.apiBaseUrl;

  getProfile(): Observable<UserProfileResponse> {
    return this.http
      .get<ApiResponse<UserProfileResponse>>(this.baseUrl + API_ENDPOINTS.users.profile)
      .pipe(map((response) => response.payload));
  }

  updateProfile(request: UpdateProfileRequest): Observable<UserProfileResponse> {
    return this.http
      .patch<ApiResponse<UserProfileResponse>>(this.baseUrl + API_ENDPOINTS.users.profile, request)
      .pipe(map((response) => response.payload));
  }

  changePassword(request: ChangePasswordRequest): Observable<MessageResponse> {
    return this.http
      .post<ApiResponse<MessageResponse>>(this.baseUrl + API_ENDPOINTS.users.changePassword, request)
      .pipe(map((response) => response.payload));
  }

  requestEmailChange(request: RequestEmailChange): Observable<VerificationCodeResponse> {
    return this.http
      .post<ApiResponse<VerificationCodeResponse>>(this.baseUrl + API_ENDPOINTS.users.requestEmail, request)
      .pipe(map((response) => response.payload));
  }

  confirmEmailChange(request: ConfirmEmailChangeRequest): Observable<ConfirmEmailChangeResponse> {
    return this.http
      .post<ApiResponse<ConfirmEmailChangeResponse>>(this.baseUrl + API_ENDPOINTS.users.confirmEmail, request)
      .pipe(map((response) => response.payload));
  }

  deleteAccount(): Observable<MessageResponse> {
    return this.http
      .delete<ApiResponse<MessageResponse>>(this.baseUrl + API_ENDPOINTS.users.account)
      .pipe(map((response) => response.payload));
  }
}
