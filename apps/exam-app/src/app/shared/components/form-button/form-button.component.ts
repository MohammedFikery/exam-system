import { Component, input } from '@angular/core';

@Component({
  selector: 'app-form-button',
  templateUrl: './form-button.component.html',
})
export class FormButtonComponent {
  readonly type = input<'button' | 'submit' | 'reset'>('submit');
  readonly variant = input<'primary' | 'outline'>('primary');
}
