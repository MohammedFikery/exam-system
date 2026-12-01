export interface Question {
  readonly id: number;
  readonly text: string;
  readonly options: readonly string[];
  readonly correctIndex: number;
}
