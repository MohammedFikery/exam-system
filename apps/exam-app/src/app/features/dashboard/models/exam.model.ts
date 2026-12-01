export interface Exam {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly questionCount: number;
  readonly durationMinutes: number;
}
