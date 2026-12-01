import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { ListFooterComponent } from '../../../../shared/components/list-footer/list-footer.component';
import { InfiniteScrollDirective } from '../../../../shared/directives/infinite-scroll/infinite-scroll.directive';
import { ExamCardComponent } from '../../components/exam-card/exam-card.component';
import { ExamService } from '../../../../core/services/exam/exam.service';
import type { Exam } from '../../models/exam.model';
import { DiplomaService } from '../../../../core/services/diploma/diploma.service';
import type { DiplomaDto } from '../../models/api-contracts.model';

@Component({
  selector: 'app-exams',
  imports: [PageHeaderComponent, ListFooterComponent, InfiniteScrollDirective, ExamCardComponent],
  templateUrl: './exams.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block min-w-0' },
})
export class ExamsComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly service = inject(ExamService);
  protected readonly exams = signal<readonly Exam[]>([]);
  protected readonly loading = signal(false);
  protected readonly hasMore = signal(true);
  protected readonly hasError = signal(false);
  private page = 1;
  private readonly diplomaService = inject(DiplomaService);
  protected readonly diploma = signal<DiplomaDto | undefined>(undefined);
  private readonly diplomaPending = signal(false);
  private readonly diplomaId = this.route.snapshot.paramMap.get('diplomaId') ?? '';

  constructor() {
    this.diplomaService
      .getById(this.diplomaId, { destroyRef: this.destroyRef, pending: this.diplomaPending })
      .subscribe({
        next: (response) => this.diploma.set(response.diploma),
        error: () => {
          // The global HTTP interceptor reports the error.
        },
      });
    this.loadMore();
  }

  protected loadMore(): void {
    if (this.loading() || !this.hasMore() || this.hasError()) {
      return;
    }

    this.service
      .getAll(
        { page: this.page, limit: 12, diplomaId: this.diplomaId },
        { destroyRef: this.destroyRef, pending: this.loading },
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
                questionCount: item.questionsCount ?? 0,
                durationMinutes: item.duration ?? 0,
              },
            ];
          });

          this.exams.update((current) => [
            ...current,
            ...items.filter((item) => !current.some((existing) => existing.id === item.id)),
          ]);
          this.page = metadata.page + 1;
          this.hasMore.set(this.page <= metadata.totalPages);
        },
        error: () => this.hasError.set(true),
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
