import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-diploma-card',
  templateUrl: './diploma-card.component.html',
})
export class DiplomaCardComponent {
  readonly title = input.required<string>();
  readonly description = input.required<string>();
  readonly imageUrl = input.required<string>();

  readonly selected = output<void>();
}
