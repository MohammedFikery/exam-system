import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { ListFooterComponent } from '../../../../shared/components/list-footer/list-footer.component';
import { InfiniteScrollDirective } from '../../../../shared/directives/infinite-scroll/infinite-scroll.directive';
import { DiplomaCardComponent } from '../../components/diploma-card/diploma-card.component';
import { DiplomaService } from '../../../../core/services/diploma/diploma.service';
import type { Diploma } from '../../models/diploma.model';

@Component({
  selector: 'app-diplomas',
  imports: [PageHeaderComponent, ListFooterComponent, InfiniteScrollDirective, DiplomaCardComponent],
  templateUrl: './diplomas.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block min-w-0' },
})
export class DiplomasComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly service = inject(DiplomaService);
  protected readonly diplomas = signal<readonly Diploma[]>([]);
  protected readonly loading = signal(false);
  protected readonly hasMore = signal(true);
  protected readonly hasError = signal(false);
  private page = 1;

  constructor() {
    this.loadMore();
  }

  protected loadMore(): void {
    if (this.loading() || !this.hasMore() || this.hasError()) {
      return;
    }

    this.service
      .getAll(
        { page: this.page, limit: 12 },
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
                imageUrl: item.image ?? '',
              },
            ];
          });

          this.diplomas.update((current) => [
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

  protected openDiploma(id: string): void {
    void this.router.navigate([id, 'exams'], { relativeTo: this.route });
  }
}
