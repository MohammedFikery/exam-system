export type {
  DiplomaDto,
  ExamDto,
  QuestionDto,
} from './models/api-contracts.model';
export type {
  DiplomaGetAllQuery,
  DiplomaGetAllResponse,
  DiplomaCreateRequest,
  DiplomaCreateResponse,
  DiplomaGetByIdResponse,
  DiplomaUpdateRequest,
  DiplomaUpdateResponse,
  DiplomaDeleteResponse,
} from './models/diploma-api.model';
export type {
  ExamGetAllQuery,
  ExamGetAllResponse,
  ExamCreateRequest,
  ExamCreateResponse,
  ExamGetByIdResponse,
  ExamUpdateRequest,
  ExamUpdateResponse,
  ExamDeleteResponse,
} from './models/exam-api.model';
export type {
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
} from './models/question-api.model';
export type {
  SubmissionGetAllQuery,
  SubmissionGetAllResponse,
  SubmissionCreateRequest,
  SubmissionCreateResponse,
  SubmissionGetByIdResponse,
} from './models/submission-api.model';
