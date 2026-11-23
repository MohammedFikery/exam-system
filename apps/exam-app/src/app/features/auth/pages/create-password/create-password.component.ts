import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { AbstractControl, ValidationErrors, ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';

import { AuthService } from '../../../../core/services/auth/auth.service';
import { NotificationService } from '../../../../core/services/share/notification.service';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { RegistrationStepsComponent } from '../../components/registration-steps.component';
import { RegistrationStateService } from '../../../../core/services/auth/registration-state.service';
import { LoadingButtonComponent } from '../../../../shared/components/loading-button/loading-button.component';

function passwordsMatch(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmPassword = control.get('confirmPassword')?.value;

  if (!password || !confirmPassword) {
    return null;
  }

  return password === confirmPassword ? null : { passwordMismatch: true };
}

@Component({
  selector: 'app-create-password',
  imports: [ReactiveFormsModule, RouterLink, IconComponent, RegistrationStepsComponent, LoadingButtonComponent],
  templateUrl: './create-password.component.html',
  styleUrl: './create-password.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CreatePasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly notificationService = inject(NotificationService);
  private readonly registrationState = inject(RegistrationStateService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly showPassword = signal(false);
  readonly showConfirmPassword = signal(false);
  readonly isSubmitting = signal(false);

  readonly form = this.fb.nonNullable.group(
    {
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    },
    { validators: passwordsMatch },
  );

  get password() {
    return this.form.controls.password;
  }

  get confirmPassword() {
    return this.form.controls.confirmPassword;
  }

  get hasPasswordMismatch(): boolean {
    return this.form.hasError('passwordMismatch') && (this.confirmPassword.touched || this.confirmPassword.dirty);
  }

  togglePassword(): void {
    this.showPassword.update((value) => !value);
  }

  toggleConfirmPassword(): void {
    this.showConfirmPassword.update((value) => !value);
  }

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
      .register({
        email,
        username: personalDetails.username,
        firstName: personalDetails.firstName,
        lastName: personalDetails.lastName,
        phone: personalDetails.phone,
        password,
        confirmPassword,
      })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isSubmitting.set(false)),
      )
      .subscribe({
        next: () => {
          this.registrationState.clear();
          this.form.reset();

          this.notificationService.success('Your account has been created successfully.');

          void this.router.navigate(['/auth/login']);
        },
        error: () => {
          // HTTP errors are handled by the global ErrorInterceptor.
        },
      });
  }
}
