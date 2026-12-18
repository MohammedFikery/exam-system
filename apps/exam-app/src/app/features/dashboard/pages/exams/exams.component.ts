import { TranslatePipe } from '@ngx-translate/core';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

import { finalize } from 'rxjs';

import { DiplomaService } from '@core/services/diploma/diploma.service';
import { ExamService } from '@core/services/exam/exam.service';
import { injectRequestErrorHandler } from '@core/utils/request-error-handler.util';
import { ExamCardComponent } from '@dashboard/components/exam-card/exam-card.component';
import type { Exam } from '@dashboard/interfaces/exam.interface';
import type { DiplomaDto } from '@dashboard/models/api-contracts.model';
import { InfiniteScrollDirective } from '@shared/directives/infinite-scroll/infinite-scroll.directive';
import { ListFooterComponent } from '@shared/components/list-footer/list-footer.component';
import { PageHeaderComponent } from '@shared/components/page-header/page-header.component';

@Component({
  selector: 'app-exams',
  imports: [TranslatePipe, PageHeaderComponent, ListFooterComponent, InfiniteScrollDirective, ExamCardComponent],
  templateUrl: './exams.component.html',
})
export class ExamsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly handleRequestError = injectRequestErrorHandler();
  private readonly service = inject(ExamService);
  protected readonly exams = signal<readonly Exam[]>([]);
  protected readonly requestInFlight = signal(false);
  protected readonly hasMore = signal(true);
  protected readonly hasError = signal(false);
  private page = 1;
  private readonly diplomaService = inject(DiplomaService);
  protected readonly diploma = signal<DiplomaDto | undefined>(undefined);
  private readonly diplomaId = this.route.snapshot.paramMap.get('diplomaId') ?? '';

  constructor() {
    this.diplomaService
      .getById(this.diplomaId)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: (response) => this.diploma.set(response.diploma),
        error: this.handleRequestError,
      });
    this.loadMore();
  }

  protected loadMore(): void {
    if (this.requestInFlight() || !this.hasMore() || this.hasError()) {
      return;
    }

    this.requestInFlight.set(true);
    this.service
      .getAll({ page: this.page, limit: 12, diplomaId: this.diplomaId })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.requestInFlight.set(false)),
      )
      .subscribe({
        next: (response) => {
          const { data, metadata } = response.payload;
          const items = data.flatMap((item) => {
            const { id } = item;
            if (!id) {
              return [];
            }

            return [
              {
                id,
                title: item.title ?? '',
                description: item.description ?? '',
                imageUrl: item.image,
                questionCount: item.questionsCount ?? 0,
                durationMinutes: item.duration ?? 0,
              },
            ];
          });

          this.exams.update((current) => [...current, ...items.filter((item) => !current.some((existing) => existing.id === item.id))]);
          this.page = metadata.page + 1;
          this.hasMore.set(this.page <= metadata.totalPages);
        },
        error: (error: unknown) => this.handleRequestError(error, () => this.hasError.set(true)),
      });
  }

  protected retry(): void {
    this.hasError.set(false);
    this.loadMore();
  }

  protected goBack(): void {
    void this.router.navigate(['/dashboard/diplomas']);
  }

  protected startExam(id: string): void {
    void this.router.navigate([id, 'questions'], { relativeTo: this.route });
  }
}
