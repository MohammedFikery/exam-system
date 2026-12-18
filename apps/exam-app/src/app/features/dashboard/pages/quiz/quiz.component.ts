import { TranslateService } from '@ngx-translate/core';
import { TranslatePipe } from '@ngx-translate/core';
import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

import { EMPTY, finalize, switchMap } from 'rxjs';

import { ExamService } from '@core/services/exam/exam.service';
import { QuestionService } from '@core/services/question/question.service';
import { SubmissionService } from '@core/services/submission/submission.service';
import { injectRequestErrorHandler } from '@core/utils/request-error-handler.util';
import { ResultChartComponent } from '@dashboard/components/result-chart/result-chart.component';
import type { ExamDto, QuestionDto } from '@dashboard/models/api-contracts.model';
import type { SubmissionCreateResponse } from '@dashboard/models/submission-api.model';
import { PageHeaderComponent } from '@shared/components/page-header/page-header.component';

@Component({
  selector: 'app-quiz',
  imports: [TranslatePipe, PageHeaderComponent, ResultChartComponent],
  templateUrl: './quiz.component.html',
})
export class QuizComponent {
  private readonly translate = inject(TranslateService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly handleRequestError = injectRequestErrorHandler();
  private readonly examService = inject(ExamService);
  private readonly questionService = inject(QuestionService);
  private readonly submissionService = inject(SubmissionService);
  private readonly diplomaId = this.route.snapshot.paramMap.get('diplomaId');
  private readonly examId = this.route.snapshot.paramMap.get('examId') ?? '';
  protected readonly exam = signal<ExamDto | undefined>(undefined);
  protected readonly questions = signal<readonly QuestionDto[]>([]);
  private readonly requestInFlight = signal(false);
  protected readonly submitting = signal(false);
  protected readonly loadError = signal(false);
  protected readonly submitError = signal(false);
  protected readonly result = signal<SubmissionCreateResponse['payload'] | null>(null);
  protected readonly index = signal(0);
  protected readonly answers = signal<Readonly<Record<string, string>>>({});
  protected readonly finished = computed(() => this.result() !== null);
  protected readonly remaining = signal(0);
  private deadline = 0;
  private startedAt = '';
  protected readonly question = computed(() => this.questions()[this.index()]);
  protected readonly correct = computed(() => this.result()?.submission.correctAnswers ?? 0);
  protected readonly incorrect = computed(() => this.result()?.submission.wrongAnswers ?? 0);
  protected readonly progress = computed(() => (this.questions().length ? (this.finished() ? 100 : ((this.index() + 1) / this.questions().length) * 100) : 0));
  protected readonly clock = computed(
    () =>
      `${Math.floor(this.remaining() / 60)
        .toString()
        .padStart(2, '0')}:${(this.remaining() % 60).toString().padStart(2, '0')}`,
  );
  protected readonly timePercent = computed(() => {
    const duration = this.exam()?.duration;
    return duration ? (this.remaining() / (duration * 60)) * 100 : 0;
  });
  constructor() {
    this.load();
    const timer = setInterval(() => {
      if (!this.deadline || this.finished()) return;
      this.remaining.set(Math.max(0, Math.ceil((this.deadline - Date.now()) / 1000)));
      if (!this.remaining() && !this.submitError()) this.submit();
    }, 250);
    this.destroyRef.onDestroy(() => clearInterval(timer));
  }
  protected load(): void {
    if (this.requestInFlight()) return;

    this.loadError.set(false);
    this.requestInFlight.set(true);
    this.examService
      .getById(this.examId)
      .pipe(
        switchMap((response) => {
          const exam = response.payload?.exam;

          if (!response.status || !exam || exam.diplomaId !== this.diplomaId || !exam.duration || exam.duration <= 0) {
            this.loadError.set(true);
            return EMPTY;
          }

          this.exam.set(exam);
          return this.questionService.getByExam(this.examId);
        }),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.requestInFlight.set(false)),
      )
      .subscribe({
        next: (response) => {
          this.questions.set(response.payload.questions.filter((question) => !!question.id && !!question.answers?.length));

          if (this.questions().length) {
            this.restart();
          } else {
            this.loadError.set(true);
          }
        },
        error: (error: unknown) => this.handleRequestError(error, () => this.loadError.set(true)),
      });
  }
  protected select(id: string | undefined, option: string | undefined): void {
    if (id && option && !this.finished() && !this.submitting() && this.remaining() > 0 && !this.submitError())
      this.answers.update((a) => ({ ...a, [id]: option }));
  }
  protected previous(): void {
    if (!this.finished() && !this.submitting()) this.index.update((i) => Math.max(0, i - 1));
  }
  protected next(): void {
    if (this.finished() || this.submitting()) return;
    if (this.index() === this.questions().length - 1 || this.submitError()) this.submit();
    else this.index.update((i) => i + 1);
  }
  protected submit(): void {
    if (this.finished() || this.submitting() || !this.questions().length || !this.startedAt) return;
    this.submitError.set(false);
    this.submitting.set(true);
    this.submissionService
      .create({
        examId: this.examId,
        startedAt: this.startedAt,
        answers: Object.entries(this.answers()).map(([questionId, answerId]) => ({ questionId, answerId })),
      })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.submitting.set(false)),
      )
      .subscribe({
        next: (response) => this.result.set(response.payload),
        error: (error: unknown) => this.handleRequestError(error, () => this.submitError.set(true)),
      });
  }
  protected restart(): void {
    this.answers.set({});
    this.index.set(0);
    this.result.set(null);
    this.submitError.set(false);
    this.remaining.set((this.exam()?.duration ?? 0) * 60);
    this.startedAt = new Date().toISOString();
    this.deadline = Date.now() + this.remaining() * 1000;
  }
  protected answerText(answer: Readonly<Record<string, unknown>> | null | undefined): string {
    return typeof answer?.['text'] === 'string' ? answer['text'] : this.translate.instant('unavailable');
  }
  protected explore(): void {
    void this.router.navigate(['/dashboard/diplomas', this.diplomaId, 'exams']);
  }
}
