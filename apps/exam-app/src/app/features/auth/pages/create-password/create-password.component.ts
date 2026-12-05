import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { finalize } from 'rxjs';

import { RegistrationStepsComponent } from '@auth/components/registration-steps.component';
import { passwordsMatch } from '@auth/passwords-match.validator';
import { AuthService } from '@core/services/auth/auth.service';
import { RegistrationStateService } from '@core/services/auth/registration-state.service';
import { NotificationService } from '@core/services/share/notification.service';
import { injectRequestErrorHandler } from '@core/utils/request-error-handler.util';
import { IconComponent, InputComponent, FormButtonComponent, PasswordVisibilityToggleComponent } from '@shared/ui';

@Component({
  selector: 'app-create-password',
  imports: [ReactiveFormsModule, RouterLink, IconComponent, RegistrationStepsComponent, FormButtonComponent, InputComponent, PasswordVisibilityToggleComponent],
  templateUrl: './create-password.component.html',
})
export class CreatePasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly notificationService = inject(NotificationService);
  private readonly registrationState = inject(RegistrationStateService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly handleRequestError = injectRequestErrorHandler();

  readonly isSubmitting = signal(false);

  readonly form = this.fb.nonNullable.group(
    {
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    },
    { validators: passwordsMatch },
  );

  submit(): void {
    if (this.isSubmitting()) {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const email = this.registrationState.email();
    const personalDetails = this.registrationState.personalDetails();

    if (!email || !personalDetails) {
      this.notificationService.warning('Registration information is missing. Please start again.');
      void this.router.navigate(['/auth/register']);
      return;
    }

    const { password, confirmPassword } = this.form.getRawValue();

    this.isSubmitting.set(true);
    this.authService
      .register(
        {
          email,
          username: personalDetails.username,
          firstName: personalDetails.firstName,
          lastName: personalDetails.lastName,
          phone: personalDetails.phone,
          password,
          confirmPassword,
        },
      )
      .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        error: this.handleRequestError,
        next: () => {
          this.registrationState.clear();
          this.form.reset();

          this.notificationService.success('Your account has been created successfully.');

          void this.router.navigate(['/auth/login']);
        },
      });
  }
}
