import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { AuthService } from '../../../../core/services/auth.service';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { RegistrationStepsComponent } from '../../components/registration-steps.component';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-verify-otp',
  imports: [RouterLink, IconComponent, RegistrationStepsComponent],
  templateUrl: './verify-otp.component.html',
  styleUrl: './verify-otp.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class VerifyOtpComponent {
  private readonly authService = inject(AuthService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly notificationService = inject(NotificationService);
  readonly digits = signal<string[]>(Array(6).fill(''));
  readonly errorMessage = signal<string | null>(null);
  readonly isSubmitting = signal(false);

  get code(): string {
    return this.digits().join('');
  }

  onInput(event: Event, index: number): void {
    const input = event.target as HTMLInputElement;
    const value = input.value.replace(/\D/g, '').slice(-1);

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
    this.digits.set(value.split(''));
    this.errorMessage.set(null);

    const input = event.target as HTMLInputElement;
    this.focusDigit(input, 5);
  }

  verify(): void {
    if (this.isSubmitting()) {
      return;
    }

    if (!/^\d{6}$/.test(this.code)) {
      this.errorMessage.set('Please enter the 6-digit verification code.');
      return;
    }

    const email = this.route.snapshot.queryParamMap.get('email')?.trim();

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
          this.notificationService.success(response.message);

          void this.router.navigate(['/auth/personal-details'], {
            queryParams: { email },
          });
        },
      });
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
