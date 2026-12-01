export interface DiplomaDto {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly image: string;
  readonly immutable: boolean;
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface DiplomasMetadata {
  readonly page: number;
  readonly limit: number;
  readonly total: number;
  readonly totalPages: number;
}

export interface DiplomasPayload {
  readonly data: readonly DiplomaDto[];
  readonly metadata: DiplomasMetadata;
}

export interface GetDiplomasResponse {
  readonly status: boolean;
  readonly code: number;
  readonly payload: DiplomasPayload;
}
