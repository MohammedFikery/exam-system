import { Component, input } from '@angular/core';
import { IconComponent } from '../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-registration-steps',
  imports: [IconComponent],
  templateUrl: './registration-steps.component.html',
  styleUrl: './registration-steps.component.css',
})
export class RegistrationStepsComponent {
  readonly currentStep = input.required<number>();
  readonly totalSteps = 4;

  readonly steps = [1, 2, 3, 4];
}
