export interface ApiResponse<T> {
  readonly status: boolean;
  readonly code: number;
  readonly payload: T;
}
