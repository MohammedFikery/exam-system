import { Component, DestroyRef, inject, signal, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

import { finalize } from 'rxjs';

import { AuthStateService } from '@core/services/auth/auth-state.service';
import { UserService } from '@core/services/users/user.service';

import {
  DialogComponent,
  InputComponent,
  FormButtonComponent,
  IconComponent,
  StepIndicatorComponent,
  OtpInputComponent,
  OtpResendComponent,
} from '@shared/ui';

type ChangeEmailStep = 1 | 2;

@Component({
  selector: 'app-change-email-dialog',
  imports: [
    ReactiveFormsModule,
    DialogComponent,
    InputComponent,
    FormButtonComponent,
    IconComponent,
    StepIndicatorComponent,
    OtpInputComponent,
    OtpResendComponent,
  ],
  templateUrl: './change-email-dialog.component.html',
  host: {
    class: 'flex min-h-0 flex-1 flex-col',
  },
})
export class ChangeEmailDialogComponent {
  private readonly fb = inject(FormBuilder);
  private readonly userService = inject(UserService);
  private readonly authState = inject(AuthStateService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly router = inject(Router);

  private readonly dialogRef = inject(MatDialogRef<ChangeEmailDialogComponent, boolean>);

  private readonly otpResend = viewChild(OtpResendComponent);

  protected readonly currentStep = signal<ChangeEmailStep>(1);
  protected readonly newEmail = signal('');

  protected readonly isSubmitting = signal(false);
  protected readonly isResending = signal(false);

  protected readonly errorMessage = signal<string | null>(null);

  protected readonly emailForm = this.fb.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
  });

  protected readonly otpForm = this.fb.nonNullable.group({
    code: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]],
  });

  protected get email() {
    return this.emailForm.controls.email;
  }

  protected get code() {
    return this.otpForm.controls.code;
  }

  protected next(): void {
    if (this.isSubmitting() || this.currentStep() !== 1) {
      return;
    }

    this.errorMessage.set(null);
    this.email.setValue(this.email.value.trim());

    if (this.emailForm.invalid) {
      this.emailForm.markAllAsTouched();
      return;
    }

    const newEmail = this.email.value;
    const currentEmail = this.authState.user()?.email;

    if (newEmail.toLowerCase() === currentEmail?.toLowerCase()) {
      this.errorMessage.set('Please enter an email address different from your current email.');

      return;
    }

    const token = this.authState.getValidToken();

    if (!token) {
      this.redirectToLogin();
      return;
    }

    this.isSubmitting.set(true);
    this.emailForm.disable({ emitEvent: false });
    this.dialogRef.disableClose = true;

    this.userService
      .requestEmailChange({ newEmail })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.isSubmitting.set(false);
          this.emailForm.enable({ emitEvent: false });
          this.dialogRef.disableClose = false;
        }),
      )
      .subscribe({
        next: () => {
          if (this.authState.token() !== token) {
            this.dialogRef.close(false);
            return;
          }

          this.newEmail.set(newEmail);
          this.otpForm.reset();
          this.currentStep.set(2);
        },
        error: () => {
          this.errorMessage.set('Unable to send the verification code. Please try again.');
        },
      });
  }

  protected editEmail(): void {
    if (this.isSubmitting() || this.isResending()) {
      return;
    }

    this.errorMessage.set(null);
    this.otpForm.reset();
    this.currentStep.set(1);
  }

  protected verifyCode(): void {
    if (this.isSubmitting() || this.isResending() || this.currentStep() !== 2) {
      return;
    }

    this.errorMessage.set(null);

    if (this.otpForm.invalid) {
      this.otpForm.markAllAsTouched();
      return;
    }

    const token = this.authState.getValidToken();

    if (!token) {
      this.redirectToLogin();
      return;
    }

    const code = this.code.value;

    this.isSubmitting.set(true);
    this.otpForm.disable({ emitEvent: false });
    this.dialogRef.disableClose = true;

    this.userService
      .confirmEmailChange({ code })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.isSubmitting.set(false);
          this.otpForm.enable({ emitEvent: false });
          this.dialogRef.disableClose = false;
        }),
      )
      .subscribe({
        next: ({ user }) => {
          if (!this.authState.updateUser(user, token)) {
            if (!this.authState.getValidToken()) {
              this.redirectToLogin();
              return;
            }

            this.dialogRef.close(false);
            return;
          }

          this.dialogRef.close(true);
        },
        error: () => {
          this.errorMessage.set('Unable to verify the code. Please check the code and try again.');
        },
      });
  }

  protected resendCode(): void {
    if (this.isResending() || this.isSubmitting() || this.currentStep() !== 2) {
      return;
    }

    this.errorMessage.set(null);

    const token = this.authState.getValidToken();

    if (!token) {
      this.redirectToLogin();
      return;
    }

    this.isResending.set(true);
    this.otpForm.disable({ emitEvent: false });
    this.dialogRef.disableClose = true;

    this.userService
      .requestEmailChange({
        newEmail: this.newEmail(),
      })
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.isResending.set(false);
          this.otpForm.enable({ emitEvent: false });
          this.dialogRef.disableClose = false;
        }),
      )
      .subscribe({
        next: () => {
          if (this.authState.token() !== token) {
            this.dialogRef.close(false);
            return;
          }

          this.otpForm.reset();
          this.otpResend()?.restart();
        },
        error: () => {
          this.errorMessage.set('Unable to resend the verification code. Please try again.');
        },
      });
  }

  private redirectToLogin(): void {
    this.dialogRef.close(false);

    void this.router.navigate(['/auth/login'], {
      replaceUrl: true,
    });
  }
}
