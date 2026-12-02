import { Component, input, output } from '@angular/core';

import { BackButtonComponent } from '@shared/components/back-button/back-button.component';
import { IconComponent } from '@shared/components/icon/icon.component';
import type { AppIconName } from '@shared/components/icon/icon.registry';

@Component({
  selector: 'app-page-header',
  imports: [IconComponent, BackButtonComponent],
  templateUrl: './page-header.component.html',
  host: {
    class: 'flex min-w-0 items-stretch gap-2.5',
  },
})
export class PageHeaderComponent {
  readonly title = input.required<string>();
  readonly icon = input.required<AppIconName>();

  readonly showBackButton = input(false);
  readonly backDisabled = input(false);
  readonly backAriaLabel = input('Go back');

  readonly back = output<void>();
}
