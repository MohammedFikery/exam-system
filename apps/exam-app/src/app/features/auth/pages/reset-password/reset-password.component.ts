import { TranslatePipe } from '@ngx-translate/core';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { finalize } from 'rxjs';

import { passwordsMatch } from '@auth/passwords-match.validator';
import { AuthService } from '@core/services/auth/auth.service';
import { NotificationService } from '@core/services/share/notification.service';
import { injectRequestErrorHandler } from '@core/utils/request-error-handler.util';
import { InputComponent, FormButtonComponent, PasswordVisibilityToggleComponent } from '@shared/ui';

@Component({
  selector: 'app-reset-password',
  imports: [TranslatePipe, ReactiveFormsModule, RouterLink, FormButtonComponent, InputComponent, PasswordVisibilityToggleComponent],
  templateUrl: './reset-password.component.html',
})
export class ResetPasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly notificationService = inject(NotificationService);
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly handleRequestError = injectRequestErrorHandler();

  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group(
    {
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    },
    {
      validators: passwordsMatch,
    },
  );

  submit(): void {
    if (this.isSubmitting()) {
      return;
    }

    this.errorMessage.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const token = this.route.snapshot.queryParamMap.get('token');

    if (!token) {
      this.errorMessage.set('invalidReset');
      return;
    }

    const { password, confirmPassword } = this.form.getRawValue();

    this.isSubmitting.set(true);
    this.authService
      .resetPassword(
        {
          token,
          newPassword: password,
          confirmPassword,
        },
      )
      .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        error: this.handleRequestError,
        next: () => {
          this.notificationService.success('changed');

          this.form.reset();

          void this.router.navigate(['/auth/login']);
        },
      });
  }
}
