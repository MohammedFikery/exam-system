import type { DiplomaDto, PaginationMetadataDto } from './api-contracts.model';
export type DiplomaGetAllQuery = {
  readonly page?: number;
  readonly limit?: number;
  readonly sortBy?: 'title' | 'createdAt';
  readonly sortOrder?: 'asc' | 'desc';
  readonly immutable?: boolean;
  readonly search?: string;
};
export type DiplomaGetAllResponse = {
  readonly status: boolean;
  readonly code: number;
  readonly payload: { readonly data: ReadonlyArray<DiplomaDto>; readonly metadata: PaginationMetadataDto };
};
export type DiplomaCreateRequest = { readonly title: string; readonly description?: string; readonly image?: string };
export type DiplomaCreateResponse = { readonly diploma?: DiplomaDto };
export type DiplomaGetByIdResponse = { readonly diploma?: DiplomaDto };
export type DiplomaUpdateRequest = { readonly title?: string; readonly description?: string; readonly image?: string };
export type DiplomaUpdateResponse = { readonly diploma?: DiplomaDto };
export type DiplomaDeleteResponse = { readonly message?: string };
