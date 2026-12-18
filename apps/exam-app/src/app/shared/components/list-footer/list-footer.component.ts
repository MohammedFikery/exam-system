import { TranslatePipe } from '@ngx-translate/core';
import { Component, computed, input, output } from '@angular/core';

import { IconComponent } from '@shared/components/icon/icon.component';

type ListFooterState = 'error' | 'more' | 'end';

@Component({
  selector: 'app-list-footer',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './list-footer.component.html',
  host: {
    class: 'block',
  },
})
export class ListFooterComponent {
  readonly hasMore = input(true);
  readonly hasError = input(false);

  readonly retry = output<void>();

  protected readonly state = computed<ListFooterState>(() => {
    if (this.hasError()) {
      return 'error';
    }

    return this.hasMore() ? 'more' : 'end';
  });
}
