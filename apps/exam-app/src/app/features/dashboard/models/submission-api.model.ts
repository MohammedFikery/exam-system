import type { PaginationMetadataDto, ExamSubmissionDto } from './api-contracts.model';
export type SubmissionGetAllQuery = { readonly examId?: string; readonly page?: number; readonly limit?: number; readonly search?: string };
export type SubmissionGetAllResponse = {
  readonly status: boolean;
  readonly code: number;
  readonly payload: { readonly data: ReadonlyArray<ExamSubmissionDto>; readonly metadata: PaginationMetadataDto };
};
export type SubmissionCreateRequest = {
  readonly examId: string;
  readonly answers?: ReadonlyArray<{ readonly questionId: string; readonly answerId: string }>;
  readonly startedAt?: string;
};
export type SubmissionCreateResponse = {
  readonly status: boolean;
  readonly code: number;
  readonly payload: {
    readonly submission: ExamSubmissionDto;
    readonly analytics: ReadonlyArray<{
      readonly questionId?: string;
      readonly questionText?: string;
      readonly selectedAnswer?: Readonly<Record<string, unknown>> | null;
      readonly isCorrect?: boolean;
      readonly correctAnswer?: Readonly<Record<string, unknown>> | null;
    }>;
  };
};
export type SubmissionGetByIdResponse = SubmissionCreateResponse;
