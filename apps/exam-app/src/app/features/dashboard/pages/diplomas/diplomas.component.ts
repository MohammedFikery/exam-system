import { TranslatePipe } from '@ngx-translate/core';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';

import { finalize } from 'rxjs';

import { DiplomaService } from '@core/services/diploma/diploma.service';
import { injectRequestErrorHandler } from '@core/utils/request-error-handler.util';
import { DiplomaCardComponent } from '@dashboard/components/diploma-card/diploma-card.component';
import type { Diploma } from '@dashboard/interfaces/diploma.interface';
import { InfiniteScrollDirective } from '@shared/directives/infinite-scroll/infinite-scroll.directive';
import { ListFooterComponent } from '@shared/components/list-footer/list-footer.component';
import { PageHeaderComponent } from '@shared/components/page-header/page-header.component';

@Component({
  selector: 'app-diplomas',
  imports: [TranslatePipe, PageHeaderComponent, ListFooterComponent, InfiniteScrollDirective, DiplomaCardComponent],
  templateUrl: './diplomas.component.html',
})
export class DiplomasComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly handleRequestError = injectRequestErrorHandler();
  private readonly service = inject(DiplomaService);
  protected readonly diplomas = signal<readonly Diploma[]>([]);
  protected readonly requestInFlight = signal(false);
  protected readonly hasMore = signal(true);
  protected readonly hasError = signal(false);
  private page = 1;

  constructor() {
    this.loadMore();
  }

  protected loadMore(): void {
    if (this.requestInFlight() || !this.hasMore() || this.hasError()) {
      return;
    }

    this.requestInFlight.set(true);
    this.service
      .getAll({ page: this.page, limit: 6 })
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
                imageUrl: item.image ?? '',
              },
            ];
          });

          this.diplomas.update((current) => [...current, ...items.filter((item) => !current.some((existing) => existing.id === item.id))]);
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

  protected openDiploma(id: string): void {
    void this.router.navigate([id, 'exams'], { relativeTo: this.route });
  }
}
