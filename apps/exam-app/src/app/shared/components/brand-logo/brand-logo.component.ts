import { TranslatePipe } from '@ngx-translate/core';
import { Component, input } from '@angular/core';

import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-brand-logo',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './brand-logo.component.html',
  host: {
    class: 'flex flex-col items-start gap-3',
  },
})
export class BrandLogoComponent {
  readonly showCompanyLogo = input(false);
  readonly companyLogoSrc = input<string | null>(null);
  readonly title = input('brand');
}
