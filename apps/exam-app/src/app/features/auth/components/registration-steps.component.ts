import { TranslatePipe } from '@ngx-translate/core';
import { Component, input } from '@angular/core';

import { IconComponent } from '@shared/ui';

@Component({
  selector: 'app-registration-steps',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './registration-steps.component.html',
})
export class RegistrationStepsComponent {
  readonly currentStep = input.required<number>();
  readonly totalSteps = 4;

  readonly steps = [1, 2, 3, 4];
}
