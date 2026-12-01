import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-brand-logo',
  imports: [IconComponent],
  templateUrl: './brand-logo.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex flex-col items-end gap-3',
  },
})
export class BrandLogoComponent {
  readonly showCompanyLogo = input(false);
  readonly companyLogoSrc = input<string | null>(null);
  readonly title = input('Exam App');
}
