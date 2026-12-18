import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { finalize } from 'rxjs';

import { passwordsMatch } from '@auth/passwords-match.validator';
import { UserService } from '@core/services/users/user.service';

import {
  FormButtonComponent,
  FormErrorComponent,
  InputComponent,
  PasswordVisibilityToggleComponent,
} from '@shared/ui';

@Component({
  selector: 'app-change-password',
  imports: [
    ReactiveFormsModule,
    InputComponent,
    PasswordVisibilityToggleComponent,
    FormButtonComponent,
    FormErrorComponent,
  ],
  templateUrl: './change-password.component.html',
  host: {
    class: 'block w-full',
  },
})
export class ChangePasswordComponent {
  private readonly fb = inject(FormBuilder);
  private readonly userService = inject(UserService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly isSubmitting = signal(false);
  protected readonly errorMessage = signal<string | null>(null);
  protected readonly successMessage = signal<string | null>(null);

  protected readonly form = this.fb.nonNullable.group(
    {
      currentPassword: ['', Validators.required],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required],
    },
    {
      validators: passwordsMatch,
    },
  );

  protected submit(): void {
    if (this.isSubmitting()) {
      return;
    }

    this.errorMessage.set(null);
    this.successMessage.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { currentPassword, password, confirmPassword } = this.form.getRawValue();

    this.isSubmitting.set(true);
    this.form.disable({ emitEvent: false });

    this.userService
      .changePassword({
        currentPassword,
        newPassword: password,
        confirmPassword,
      })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.isSubmitting.set(false);
          this.form.enable({ emitEvent: false });
        }),
      )
      .subscribe({
        next: (response) => {
          this.form.reset();

          this.successMessage.set(response?.message || 'Password changed successfully.');
        },
        error: () => {
          this.errorMessage.set('Unable to change your password. Please try again.');
        },
      });
  }
}
