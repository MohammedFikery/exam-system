import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { AuthService } from '../../../../core/services/auth/auth.service';
import { NotificationService } from '../../../../core/services/share/notification.service';
import { RegistrationStateService } from '../../../../core/services/auth/registration-state.service';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { RegistrationStepsComponent } from '../../components/registration-steps.component';
import { LoadingButtonComponent } from '../../../../shared/components/loading-button/loading-button.component';

@Component({
  selector: 'app-verify-otp',
  imports: [RouterLink, IconComponent, RegistrationStepsComponent, LoadingButtonComponent],
  templateUrl: './verify-otp.component.html',
  styleUrl: './verify-otp.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VerifyOtpComponent {
  private readonly authService = inject(AuthService);
  private readonly registrationState = inject(RegistrationStateService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly notificationService = inject(NotificationService);

  readonly digits = signal<string[]>(Array(6).fill(''));
  readonly errorMessage = signal<string | null>(null);
  readonly isSubmitting = signal(false);
  readonly isResending = signal(false);

  get code(): string {
    return this.digits().join('');
  }

  onInput(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    const numericValue = input.value.replace(/\D/g, '');

    if (numericValue.length > 1) {
      this.setCode(numericValue);
      return;
    }

    const value = numericValue.slice(-1);

    this.updateDigit(index, value);
    input.value = value;

    if (value && index < 5) {
      this.focusDigit(input, index + 1);
    }
  }

  onKeyDown(event: KeyboardEvent, index: number): void {
    const input = event.target as HTMLInputElement;

    if (event.key === 'Backspace' && !input.value && index > 0) {
      event.preventDefault();
      this.updateDigit(index - 1, '');
      this.focusDigit(input, index - 1);
    }

    if (event.key === 'ArrowLeft' && index > 0) {
      event.preventDefault();
      this.focusDigit(input, index - 1);
    }

    if (event.key === 'ArrowRight' && index < 5) {
      event.preventDefault();
      this.focusDigit(input, index + 1);
    }
  }

  onPaste(event: ClipboardEvent): void {
    const pasted = event.clipboardData?.getData('text') ?? '';
    const value = pasted.trim();

    if (!/^\d{6}$/.test(value)) {
      return;
    }

    event.preventDefault();
    this.setCode(value);
  }

  verify(): void {
    if (this.isSubmitting() || this.isResending()) {
      return;
    }

    if (!/^\d{6}$/.test(this.code)) {
      this.errorMessage.set('Please enter the 6-digit verification code.');
      return;
    }

    const email = this.getEmail();

    if (!email) {
      this.errorMessage.set('Email address is missing. Please restart registration.');
      return;
    }

    this.errorMessage.set(null);
    this.isSubmitting.set(true);

    this.authService
      .confirmEmailVerification({
        email,
        code: this.code,
      })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isSubmitting.set(false)),
      )
      .subscribe({
        next: (response) => {
          this.registrationState.markEmailVerified(email);
          this.notificationService.success(response.message);

          void this.router.navigate(['/auth/personal-details']);
        },
        error: () => {
          // HTTP errors are handled by the global ErrorInterceptor.
        },
      });
  }

  resendCode(): void {
    if (this.isResending() || this.isSubmitting()) {
      return;
    }

    const email = this.getEmail();

    if (!email) {
      this.errorMessage.set('Email address is missing. Please restart registration.');
      return;
    }

    this.errorMessage.set(null);
    this.isResending.set(true);

    this.authService
      .sendEmailVerification({ email })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isResending.set(false)),
      )
      .subscribe({
        next: (response) => {
          this.registrationState.setEmail(email);
          this.registrationState.verifiedEmail.set(null);
          this.digits.set(Array(6).fill(''));

          this.notificationService.success(response.message);
        },
      });
  }

  private getEmail(): string {
    return this.route.snapshot.queryParamMap.get('email')?.trim() || this.registrationState.email() || '';
  }

  private setCode(value: string): void {
    const numericValue = value.replace(/\D/g, '').slice(0, 6);
    const nextDigits = Array.from({ length: 6 }, (_, index) => numericValue[index] ?? '');

    this.digits.set(nextDigits);
    this.errorMessage.set(null);

    const inputs = document.querySelectorAll<HTMLInputElement>('[data-otp-container] input');

    const focusIndex = Math.min(numericValue.length, 5);
    inputs[focusIndex]?.focus();
  }

  private updateDigit(index: number, value: string): void {
    this.digits.update((digits) => digits.map((digit, currentIndex) => (currentIndex === index ? value : digit)));

    this.errorMessage.set(null);
  }

  private focusDigit(input: HTMLInputElement, index: number): void {
    const container = input.closest('[data-otp-container]');
    const inputs = container?.querySelectorAll<HTMLInputElement>('input');

    inputs?.[index]?.focus();
    inputs?.[index]?.select();
  }
}
