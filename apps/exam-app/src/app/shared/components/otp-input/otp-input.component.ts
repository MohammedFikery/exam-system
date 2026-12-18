import { TranslatePipe } from '@ngx-translate/core';
import {
  booleanAttribute,
  Component,
  ElementRef,
  forwardRef,
  input,
  numberAttribute,
  signal,
  viewChildren,
} from '@angular/core';

import { NG_VALUE_ACCESSOR, type ControlValueAccessor } from '@angular/forms';

import { InputComponent } from '../input/input.component';

@Component({
  selector: 'app-otp-input',
  imports: [TranslatePipe, InputComponent],
  templateUrl: './otp-input.component.html',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => OtpInputComponent),
      multi: true,
    },
  ],
  host: {
    class: 'block w-full',
  },
})
export class OtpInputComponent implements ControlValueAccessor {
  readonly length = input(6, {
    transform: numberAttribute,
  });

  readonly compact = input(false, {
    transform: booleanAttribute,
  });

  readonly invalid = input(false, {
    transform: booleanAttribute,
  });

  readonly describedBy = input<string | null>(null);

  protected readonly disabled = signal(false);

  protected readonly digits = signal<string[]>(Array<string>(6).fill(''));

  private readonly inputs = viewChildren<unknown, ElementRef<HTMLElement>>('otpDigit', {
    read: ElementRef,
  });
  private onChange: (value: string) => void = () => undefined;
  private onTouched: () => void = () => undefined;
  writeValue(value: string | null): void {
    this.setDigits(value ?? '');
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(disabled: boolean): void {
    this.disabled.set(disabled);
  }

  protected onInput(event: Event, index: number): void {
    if (this.disabled()) {
      return;
    }

    const target = event.target as HTMLInputElement;
    const numericValue = target.value.replace(/\D/g, '');

    if (numericValue.length > 1) {
      this.fillCode(numericValue, index);
      return;
    }

    const value = numericValue.slice(-1);

    target.value = value;

    this.updateDigit(index, value);

    if (value && index < this.length() - 1) {
      this.focusDigit(index + 1);
    }
  }

  protected onKeyDown(event: KeyboardEvent, index: number): void {
    if (this.disabled()) {
      return;
    }

    switch (event.key) {
      case 'Backspace':
        if (!this.digits()[index] && index > 0) {
          event.preventDefault();

          this.updateDigit(index - 1, '');
          this.focusDigit(index - 1);
        }
        break;

      case 'ArrowLeft':
        if (index > 0) {
          event.preventDefault();
          this.focusDigit(index - 1);
        }
        break;

      case 'ArrowRight':
        if (index < this.length() - 1) {
          event.preventDefault();
          this.focusDigit(index + 1);
        }
        break;
    }
  }

  protected onPaste(event: ClipboardEvent, index: number): void {
    event.preventDefault();

    if (this.disabled()) {
      return;
    }

    const value = event.clipboardData?.getData('text') ?? '';

    this.fillCode(value, index);
  }

  protected onFocusOut(event: FocusEvent): void {
    const container = event.currentTarget as HTMLElement;
    const nextTarget = event.relatedTarget as Node | null;

    if (!nextTarget || !container.contains(nextTarget)) {
      this.onTouched();
    }
  }

  private setDigits(value: string): void {
    const numericValue = value.replace(/\D/g, '').slice(0, this.length());

    this.digits.set(Array.from({ length: this.length() }, (_, index) => numericValue[index] ?? ''));
  }

  private updateDigit(index: number, value: string): void {
    this.digits.update((digits) =>
      digits.map((digit, currentIndex) => (currentIndex === index ? value : digit)),
    );

    this.emitValue();
  }

  private fillCode(value: string, startIndex: number): void {
    const numericValue = value.replace(/\D/g, '');

    if (!numericValue) {
      return;
    }

    const offset = numericValue.length >= this.length() ? 0 : startIndex;

    const nextDigits = [...this.digits()];

    for (let index = 0; index < numericValue.length && offset + index < this.length(); index++) {
      nextDigits[offset + index] = numericValue[index];
    }

    this.digits.set(nextDigits);

    this.emitValue();

    this.focusDigit(Math.min(offset + numericValue.length, this.length() - 1));
  }

  private emitValue(): void {
    const digits = this.digits();

    const isComplete = digits.length === this.length() && digits.every((digit) => /^\d$/.test(digit));

    this.onChange(isComplete ? digits.join('') : '');
  }

  private focusDigit(index: number): void {
    const element = this.inputs()[index]?.nativeElement;

    const input = element?.querySelector<HTMLInputElement>('input');

    input?.focus();
    input?.select();
  }
}
