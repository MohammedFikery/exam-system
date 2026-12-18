import { booleanAttribute, Component, input } from '@angular/core';

export type ButtonVariant = 'primary' | 'outline' | 'danger' | 'secondary' | 'danger-solid';
export type ButtonAlignment = 'start' | 'center' | 'end';

@Component({
  selector: 'app-form-button',
  templateUrl: './form-button.component.html',
  host: {
    class: 'block w-full',
  },
})
export class FormButtonComponent {
  readonly type = input<'button' | 'submit' | 'reset'>('submit');
  readonly variant = input<ButtonVariant>('primary');
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly align = input<ButtonAlignment>('center');

  protected readonly variantClasses: Record<ButtonVariant, string> = {
    primary: 'h-12 bg-primary text-white hover:bg-primary-hover',

    outline: 'border border-primary bg-primary/5 py-4 text-text-primary hover:bg-primary/10',

    danger: 'h-12 bg-red-50 text-red-600 hover:bg-red-100',

    secondary: 'h-12 bg-gray-200 text-text-primary hover:bg-gray-300',

    'danger-solid': 'h-12 bg-red-600 text-white hover:bg-red-700',
  };
  protected readonly alignmentClasses: Record<ButtonAlignment, string> = {
    start: 'justify-start',
    center: 'justify-center',
    end: 'justify-end',
  };
}
