import { TranslatePipe } from '@ngx-translate/core';
import { Component, computed, input, output, signal } from '@angular/core';

import type { Exam } from '@dashboard/interfaces/exam.interface';
import { IconComponent } from '@shared/components/icon/icon.component';

const DESCRIPTION_PREVIEW_LENGTH = 340;

@Component({
  selector: 'app-exam-card',
  imports: [TranslatePipe, IconComponent],
  templateUrl: './exam-card.component.html',
})
export class ExamCardComponent {
  readonly exam = input.required<Exam>();
  readonly start = output<void>();
  protected readonly expanded = signal(false);
  protected readonly description = computed(() => this.exam().description.trim());
  protected readonly hasMoreDescription = computed(() => this.description().length > DESCRIPTION_PREVIEW_LENGTH);
  protected readonly descriptionPreview = computed(() => {
    const description = this.description();
    const preview = description.slice(0, DESCRIPTION_PREVIEW_LENGTH);
    const lastSpace = preview.search(/\s\S*$/);

    return lastSpace > 0 && !/\s/.test(description.charAt(DESCRIPTION_PREVIEW_LENGTH))
      ? preview.slice(0, lastSpace)
      : preview.trimEnd();
  });

  protected toggleDescription(): void {
    this.expanded.update((value) => !value);
  }
}
