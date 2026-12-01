import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PageHeaderComponent } from '../../../../shared/components/page-header/page-header.component';
import { ListFooterComponent } from '../../../../shared/components/list-footer/list-footer.component';
import { InfiniteScrollDirective } from '../../../../shared/directives/infinite-scroll/infinite-scroll.directive';
import { DiplomaCardComponent } from '../../components/diploma-card/diploma-card.component';
import { MOCK_DIPLOMAS } from '../../data/diplomas.mock';

@Component({
  selector: 'app-diplomas',
  imports: [PageHeaderComponent, ListFooterComponent, InfiniteScrollDirective, DiplomaCardComponent],
  templateUrl: './diplomas.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block min-w-0' },
})
export class DiplomasComponent {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly visibleCount = signal(6);
  protected readonly diplomas = computed(() => MOCK_DIPLOMAS.slice(0, this.visibleCount()));
  protected readonly hasMore = computed(() => this.visibleCount() < MOCK_DIPLOMAS.length);
  protected loadMore(): void {
    this.visibleCount.update(count => Math.min(count + 6, MOCK_DIPLOMAS.length));
  }
  protected openDiploma(id: string): void {
    void this.router.navigate([id, 'exams'], { relativeTo: this.route });
  }
}
