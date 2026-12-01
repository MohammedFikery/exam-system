export interface GetDiplomasRequest {
  readonly page?: number;
  readonly limit?: number;
  readonly sortBy?: 'title' | 'createdAt';
  readonly sortOrder?: 'asc' | 'desc';
  readonly immutable?: boolean;
  readonly search?: string;
}
