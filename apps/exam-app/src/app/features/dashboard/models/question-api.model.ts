import type { QuestionDto } from './api-contracts.model';
export type QuestionGetByExamQuery = {
  readonly sortBy?: 'title' | 'createdAt';
  readonly sortOrder?: 'asc' | 'desc';
  readonly immutable?: boolean;
  readonly search?: string;
};
export type QuestionGetByExamResponse = {
  readonly status: boolean;
  readonly code: number;
  readonly payload: { readonly questions: ReadonlyArray<QuestionDto> };
};
export type QuestionCreateForExamRequest = { readonly text: string; readonly answers: ReadonlyArray<{ readonly text: string; readonly isCorrect: boolean }> };
export type QuestionCreateForExamResponse = { readonly question?: QuestionDto };
export type QuestionBulkRequest = {
  readonly questions: ReadonlyArray<{ readonly text: string; readonly answers: ReadonlyArray<{ readonly text: string; readonly isCorrect: boolean }> }>;
};
export type QuestionBulkResponse = { readonly message?: string; readonly questions?: ReadonlyArray<QuestionDto>; readonly count?: number };
export type QuestionCreateRequest = {
  readonly text: string;
  readonly examId: string;
  readonly answers: ReadonlyArray<{ readonly text: string; readonly isCorrect: boolean }>;
};
export type QuestionCreateResponse = unknown;
export type QuestionGetByIdResponse = { readonly question?: QuestionDto };
export type QuestionUpdateRequest = { readonly text?: string; readonly answers?: ReadonlyArray<{ readonly text?: string; readonly isCorrect?: boolean }> };
export type QuestionUpdateResponse = { readonly question?: QuestionDto };
export type QuestionDeleteResponse = { readonly message?: string };
