import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';

import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-loading-button',
  standalone: true,
  imports: [IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './loading-button.component.html',
})
export class LoadingButtonComponent {
  readonly loading = input(false);
  readonly disabled = input(false);

  readonly type = input<'button' | 'submit' | 'reset'>('submit');
  readonly variant = input<'primary' | 'outline'>('primary');

  readonly loadingText = input<string | null>(null);

  readonly clicked = output<void>();

  onClick(): void {
    if (this.loading() || this.disabled()) {
      return;
    }

    this.clicked.emit();
  }
}
