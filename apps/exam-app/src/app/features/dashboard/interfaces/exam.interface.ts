export interface Exam {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly imageUrl?: string | null;
  readonly questionCount: number;
  readonly durationMinutes: number;
}
