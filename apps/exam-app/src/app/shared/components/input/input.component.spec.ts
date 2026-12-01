import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { By } from '@angular/platform-browser';
import { IconComponent } from '../icon/icon.component';
import { InputComponent } from './input.component';

@Component({
  imports: [InputComponent, ReactiveFormsModule],
  template: `
    <form [formGroup]="form">
      <app-input inputId="email" label="Email" type="email" formControlName="email" [errorMessages]="messages()" />
    </form>
  `,
})
class InputTestHost {
  readonly messages = signal<Readonly<Record<string, string>>>({});
  readonly form = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
  });
}

describe('InputComponent', () => {
  it('shows validation icons and renders only the error messages supplied by the caller', async () => {
    const fixture = TestBed.createComponent(InputTestHost);
    await fixture.whenStable();

    const root = fixture.nativeElement as HTMLElement;
    const input = root.querySelector('input');
    const border = input?.parentElement;
    if (!input || !border) {
      throw new Error('Expected the input and its containing element to render.');
    }
    const validationIcon = () => fixture.debugElement.query(By.directive(IconComponent))?.injector.get(IconComponent).name();
    expect(border.classList.contains('border-border-default')).toBe(true);
    expect(validationIcon()).toBeUndefined();

    fixture.componentInstance.form.markAllAsTouched();
    await fixture.whenStable();
    expect(border.classList.contains('border-red-600')).toBe(true);
    expect(validationIcon()).toBe('X');
    expect(input.getAttribute('aria-invalid')).toBe('true');
    expect(root.querySelector('#email-error')).toBeNull();
    expect(input.hasAttribute('aria-describedby')).toBe(false);

    fixture.componentInstance.messages.set({
      required: 'Add your email to continue.',
      email: 'Use an email in the name@example.com format.',
    });
    await fixture.whenStable();
    expect(input.getAttribute('aria-describedby')).toBe('email-error');
    expect(root.querySelector('#email-error')?.textContent?.trim()).toBe('Add your email to continue.');

    input.value = 'bad-address';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await fixture.whenStable();
    expect(root.querySelector('#email-error')?.textContent?.trim()).toBe('Use an email in the name@example.com format.');

    input.value = 'user@example.com';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    await fixture.whenStable();
    expect(border.classList.contains('border-green-600')).toBe(true);
    expect(validationIcon()).toBe('Check');
    expect(input.hasAttribute('aria-invalid')).toBe(false);
    expect(input.hasAttribute('aria-describedby')).toBe(false);
    expect(root.querySelector('#email-error')).toBeNull();
  });
});
