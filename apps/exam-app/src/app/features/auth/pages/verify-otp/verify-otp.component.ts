import { Component, DestroyRef, inject, signal, viewChild } from '@angular/core';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { finalize } from 'rxjs';

import { RegistrationStepsComponent } from '@auth/components/registration-steps.component';

import { AuthService } from '@core/services/auth/auth.service';
import { RegistrationStateService } from '@core/services/auth/registration-state.service';
import { NotificationService } from '@core/services/share/notification.service';
import { injectRequestErrorHandler } from '@core/utils/request-error-handler.util';

import { IconComponent, FormButtonComponent, OtpInputComponent, OtpResendComponent } from '@shared/ui';

@Component({
  selector: 'app-verify-otp',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    IconComponent,
    RegistrationStepsComponent,
    FormButtonComponent,
    OtpInputComponent,
    OtpResendComponent,
  ],
  templateUrl: './verify-otp.component.html',
})
export class VerifyOtpComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly registrationState = inject(RegistrationStateService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly handleRequestError = injectRequestErrorHandler();
  private readonly notificationService = inject(NotificationService);

  private readonly otpResend = viewChild(OtpResendComponent);

  protected readonly isSubmitting = signal(false);
  protected readonly isResending = signal(false);

  protected readonly error = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group({
    code: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
  });

  protected get code() {
    return this.form.controls.code;
  }

  protected verify(): void {
    if (this.isSubmitting() || this.isResending()) {
      return;
    }

    this.error.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const email = this.getEmail();

    if (!email) {
      this.error.set('Email address is missing. Please restart registration.');
      return;
    }

    const request = {
      email,
      code: this.code.value,
    };

    this.isSubmitting.set(true);
    this.form.disable();

    this.authService
      .confirmEmailVerification(request)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.isSubmitting.set(false);
          this.form.enable();
        }),
      )
      .subscribe({
        error: this.handleRequestError,
        next: (response) => {
          this.registrationState.markEmailVerified(email);

          this.notificationService.success(response.message);

          void this.router.navigate(['/auth/personal-details']);
        },
      });
  }

  protected resendCode(): void {
    if (this.isResending() || this.isSubmitting()) {
      return;
    }

    const email = this.getEmail();

    if (!email) {
      this.error.set('Email address is missing. Please restart registration.');
      return;
    }

    this.error.set(null);
    this.isResending.set(true);
    this.form.disable();

    this.authService
      .sendEmailVerification({ email })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.isResending.set(false);
          this.form.enable();
        }),
      )
      .subscribe({
        error: this.handleRequestError,
        next: (response) => {
          this.registrationState.setEmail(email);
          this.registrationState.verifiedEmail.set(null);

          this.form.reset();
          this.otpResend()?.restart();

          this.notificationService.success(response.message);
        },
      });
  }

  private getEmail(): string {
    return this.route.snapshot.queryParamMap.get('email')?.trim() || this.registrationState.email() || '';
  }
}
