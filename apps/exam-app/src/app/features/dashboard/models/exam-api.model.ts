import type { ExamDto, PaginationMetadataDto } from './api-contracts.model';

export type ExamGetAllQuery = {
  readonly diplomaId?: string;
  readonly immutable?: boolean;
  readonly page?: number;
  readonly limit?: number;
  readonly sortBy?: 'title' | 'createdAt' | 'questions';
  readonly sortOrder?: 'asc' | 'desc';
  readonly search?: string;
};

export type ExamGetAllResponse = {
  readonly status: boolean;
  readonly code: number;
  readonly payload: {
    readonly data: ReadonlyArray<ExamDto>;
    readonly metadata: PaginationMetadataDto;
  };
};

export type ExamCreateRequest = {
  readonly title: string;
  readonly description?: string;
  readonly image?: string;
  readonly duration: number;
  readonly diplomaId: string;
};

export type ExamCreateResponse = {
  readonly exam?: ExamDto;
};

export type ExamGetByIdResponse = {
  readonly status: boolean;
  readonly code: number;
  readonly payload: {
    readonly exam: ExamDto;
  };
};

export type ExamUpdateRequest = {
  readonly title?: string;
  readonly description?: string;
  readonly image?: string;
  readonly duration?: number;
  readonly diplomaId?: string;
};

export type ExamUpdateResponse = {
  readonly exam?: ExamDto;
};

export type ExamDeleteResponse = {
  readonly message?: string;
};
