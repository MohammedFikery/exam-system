import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';

import { IconComponent } from '../icon/icon.component';

type ListFooterState = 'loading' | 'error' | 'more' | 'end';

@Component({
  selector: 'app-list-footer',
  imports: [IconComponent],
  templateUrl: './list-footer.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block',
  },
})
export class ListFooterComponent {
  readonly loading = input(false);
  readonly hasMore = input(true);
  readonly hasError = input(false);

  readonly retry = output<void>();

  protected readonly state = computed<ListFooterState>(() => {
    if (this.loading()) {
      return 'loading';
    }

    if (this.hasError()) {
      return 'error';
    }

    return this.hasMore() ? 'more' : 'end';
  });
}
