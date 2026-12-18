import { TranslatePipe } from '@ngx-translate/core';
import { Component, input, output } from '@angular/core';

import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-back-button',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './back-button.component.html',
  host: {
    class: 'flex shrink-0 self-stretch',
  },
})
export class BackButtonComponent {
  readonly disabled = input(false);
  readonly ariaLabel = input('goBack');

  readonly back = output<void>();
}
