import { TranslatePipe } from '@ngx-translate/core';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { finalize } from 'rxjs';

import { AuthService } from '@core/services/auth/auth.service';
import { injectRequestErrorHandler } from '@core/utils/request-error-handler.util';
import { FormButtonComponent, IconComponent, InputComponent } from '@shared/ui';

@Component({
  selector: 'app-forgot-password',
  imports: [TranslatePipe, ReactiveFormsModule, RouterLink, FormButtonComponent, IconComponent, InputComponent],
  templateUrl: './forgot-password.component.html',
})
export class ForgotPasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);
  private readonly handleRequestError = injectRequestErrorHandler();

  readonly isSubmitting = signal(false);

  readonly form = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  get email() {
    return this.form.controls.email;
  }

  submit(): void {
    if (this.isSubmitting()) {
      return;
    }

    const email = this.email.value.trim();
    this.email.setValue(email);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const redirectUrl = new URL('/auth/reset-password', window.location.origin).toString();

    this.isSubmitting.set(true);
    this.authService
      .forgotPassword({
        email,
        redirectUrl,
      })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isSubmitting.set(false)),
      )
      .subscribe({
        error: this.handleRequestError,
        next: () => {
          void this.router.navigate(['/auth/password-reset-sent'], {
            state: { email },
          });
        },
      });
  }
}
