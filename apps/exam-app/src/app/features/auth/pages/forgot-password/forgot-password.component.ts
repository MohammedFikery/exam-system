import { Component, DestroyRef, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { AuthService } from '../../../../core/services/auth/auth.service';
import { LoadingButtonComponent } from '../../../../shared/components/loading-button/loading-button.component';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { InputComponent } from '../../../../shared/components/input/input.component';

@Component({
  selector: 'app-forgot-password',
  imports: [ReactiveFormsModule, RouterLink, LoadingButtonComponent, IconComponent, InputComponent],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css',
})
export class ForgotPasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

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

    this.authService
      .forgotPassword(
        {
          email,
          redirectUrl,
        },
        { destroyRef: this.destroyRef, pending: this.isSubmitting },
      )
      .subscribe({
        next: () => {
          void this.router.navigate(['/auth/password-reset-sent'], {
            state: { email },
          });
        },
      });
  }
}
