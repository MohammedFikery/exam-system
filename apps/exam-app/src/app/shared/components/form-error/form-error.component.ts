import { Component, input } from '@angular/core';

import { IconComponent } from '../icon/icon.component';

@Component({
  selector: 'app-form-error',
  imports: [IconComponent],
  templateUrl: './form-error.component.html',
  host: {
    class: 'block',
  },
})
export class FormErrorComponent {
  readonly message = input.required<string>();
}
