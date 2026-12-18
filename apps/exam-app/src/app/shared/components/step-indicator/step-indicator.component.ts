import { TranslatePipe } from '@ngx-translate/core';
import { Component, computed, input } from '@angular/core';

@Component({
  imports: [TranslatePipe],
  selector: 'app-step-indicator',
  templateUrl: './step-indicator.component.html',
  host: {
    class: 'block w-full',
  },
})
export class StepIndicatorComponent {
  readonly totalSteps = input.required<number>();
  readonly currentStep = input.required<number>();

  protected readonly steps = computed(() =>
    Array.from({ length: this.totalSteps() }, (_, index) => index + 1),
  );
}
