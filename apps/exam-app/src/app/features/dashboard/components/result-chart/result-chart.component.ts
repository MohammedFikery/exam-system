import { TranslatePipe } from '@ngx-translate/core';
import { Component, computed, input } from '@angular/core';

@Component({
  imports: [TranslatePipe],
  selector: 'app-result-chart',
  templateUrl: './result-chart.component.html',
  host: { class: 'block' },
})
export class ResultChartComponent {
  readonly correct = input.required<number>();
  readonly incorrect = input.required<number>();
  protected readonly percentage = computed(() => {
    const total = this.correct() + this.incorrect();
    return total ? this.correct() / total * 100 : 0;
  });
}
