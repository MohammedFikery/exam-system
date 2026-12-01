import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import type { Exam } from '../../models/exam.model';

@Component({
  selector: 'app-exam-card',
  templateUrl: './exam-card.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'block' },
})
export class ExamCardComponent {
  readonly exam = input.required<Exam>();
  readonly start = output<void>();
  protected readonly expanded = signal(false);
  protected toggleDescription(): void {
    this.expanded.update(value => !value);
  }
}
