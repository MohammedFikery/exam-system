import {
  AfterViewInit,
  booleanAttribute,
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  DestroyRef,
  DOCUMENT,
  forwardRef,
  inject,
  Injector,
  input,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { COMPOSITION_BUFFER_MODE, ControlValueAccessor, NG_VALUE_ACCESSOR, NgControl } from '@angular/forms';
import { IconComponent } from '../icon/icon.component';

export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'search' | 'url';

type InputValue = string | number | null;

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [IconComponent],
  templateUrl: './input.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': "inputClass() === null ? 'block w-full' : 'contents'",
  },
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true,
    },
  ],
})
export class InputComponent implements ControlValueAccessor, AfterViewInit {
  readonly inputId = input<string | null>(null);
  readonly label = input('');
  readonly type = input<InputType>('text');
  readonly placeholder = input('');
  readonly autocomplete = input('off');
  readonly inputClass = input<string | null>(null);
  readonly inputMode = input<string | null>(null);
  readonly maxLength = input<number | null>(null);
  readonly ariaLabel = input<string | null>(null);
  readonly describedBy = input<string | null>(null);
  readonly inputValue = input<string>();
  readonly inputDisabled = input(false);
  readonly compact = input(false, { transform: booleanAttribute });

  readonly readonly = input(false, {
    transform: booleanAttribute,
  });

  readonly required = input(false, {
    transform: booleanAttribute,
  });

  readonly invalid = input<boolean | null>(null);
  readonly errorMessage = input('');
  readonly errorMessages = input<Readonly<Record<string, string>>>({});
  readonly groupError = input<string | null>(null);

  protected readonly value = signal<InputValue>(null);
  protected readonly disabled = signal(false);
  private readonly injector = inject(Injector);
  private readonly changeDetector = inject(ChangeDetectorRef);
  private readonly destroyRef = inject(DestroyRef);

  private get control() {
    return this.injector.get(NgControl, null, { self: true })?.control;
  }

  ngAfterViewInit(): void {
    this.control?.events.pipe(takeUntilDestroyed(this.destroyRef)).subscribe(() => this.changeDetector.markForCheck());
  }

  protected get validationState(): 'invalid' | 'valid' | null {
    if (this.disabled() || this.inputDisabled() || this.readonly()) {
      return null;
    }

    const override = this.invalid();
    if (override !== null) {
      return override ? 'invalid' : 'valid';
    }

    const control = this.control;
    if (!control || control.pending || control.disabled) {
      return null;
    }

    if ((control.touched && control.invalid) || (this.groupError() && (control.touched || control.dirty))) {
      return 'invalid';
    }

    return control.touched && control.valid && String(control.value ?? '').trim() ? 'valid' : null;
  }

  protected get borderClasses(): string {
    switch (this.validationState) {
      case 'invalid':
        return 'border-red-600 focus-within:ring-red-600/15';
      case 'valid':
        return 'border-green-600 focus-within:ring-green-600/15';
      default:
        return 'border-border-default focus-within:border-primary focus-within:ring-primary/15';
    }
  }

  protected get validationMessage(): string | null {
    if (this.validationState !== 'invalid') {
      return null;
    }

    const messages = this.errorMessages();
    for (const key of Object.keys(this.control?.errors ?? {})) {
      if (Object.prototype.hasOwnProperty.call(messages, key) && messages[key]) {
        return messages[key];
      }
    }

    return this.groupError() || this.errorMessage() || null;
  }

  protected get errorId(): string | null {
    const id = this.inputId();
    return id ? `${id}-error` : null;
  }

  protected get descriptionIds(): string | null {
    return [this.describedBy(), this.validationMessage && this.errorId].filter(Boolean).join(' ') || null;
  }

  private readonly bufferComposition =
    inject(COMPOSITION_BUFFER_MODE, { optional: true }) ?? !/android (\d+)/i.test(inject(DOCUMENT).defaultView?.navigator.userAgent ?? '');
  private composing = false;
  private onChange?: (value: InputValue) => void;
  private onTouched?: () => void;

  writeValue(value: InputValue): void {
    this.value.set(value ?? null);
  }

  registerOnChange(fn: (value: InputValue) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled.set(isDisabled);
  }

  protected handleInput(event: Event): void {
    if (this.bufferComposition && this.composing) {
      return;
    }

    const element = event.target as HTMLInputElement;

    const value = this.type() === 'number' ? (Number.isFinite(element.valueAsNumber) ? element.valueAsNumber : null) : element.value;

    this.value.set(value);
    this.onChange?.(value);
  }

  protected startComposition(): void {
    this.composing = true;
  }

  protected endComposition(event: Event): void {
    this.composing = false;
    if (this.bufferComposition) {
      this.handleInput(event);
    }
  }

  protected handleBlur(): void {
    this.onTouched?.();
  }
}
