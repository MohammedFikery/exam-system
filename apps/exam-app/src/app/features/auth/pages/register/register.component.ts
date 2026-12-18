import { TranslatePipe } from '@ngx-translate/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  type ValidationErrors,
  Validators,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { catchError, filter, finalize, map, type Observable, of, startWith, take } from 'rxjs';

import { AuthService } from '@core/services/auth/auth.service';
import { IconComponent, InputComponent, FormButtonComponent } from '@shared/ui';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [TranslatePipe, ReactiveFormsModule, IconComponent, RouterLink, FormButtonComponent, InputComponent],
  templateUrl: './register.component.html',
})
export class RegisterComponent {
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  readonly isSubmitting = signal(false);

  readonly form = new FormGroup({
    email: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.email],
      asyncValidators: [(control) => this.verifyEmail(control.value)],
      updateOn: 'blur',
    }),
  });

  get email(): FormControl<string> {
    return this.form.controls.email;
  }

  submit(event: Event): void {
    if (this.isSubmitting()) {
      return;
    }

    const formElement = event.currentTarget as HTMLFormElement | null;
    formElement?.querySelector<HTMLInputElement>('input:focus')?.blur();
    this.form.markAllAsTouched();

    if (this.email.hasError('emailVerificationFailed')) {
      this.email.updateValueAndValidity();
    }

    const email = this.email.value.trim();

    this.isSubmitting.set(true);
    this.email.statusChanges
      .pipe(
        startWith(this.email.status),
        filter((status) => status !== 'PENDING'),
        take(1),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isSubmitting.set(false)),
      )
      .subscribe((status) => {
        if (status === 'VALID' && this.email.value.trim() === email) {
          void this.router.navigate(['/auth/verify-otp'], {
            queryParams: { email },
          });
        }
      });
  }

  private verifyEmail(value: string): Observable<ValidationErrors | null> {
    return this.authService.sendEmailVerification({ email: value.trim() }).pipe(
      map(() => null),
      catchError((error: unknown) => {
        if (error instanceof HttpErrorResponse) {
          const message = typeof error.error === 'string' ? error.error : error.error?.message;
          const alreadyRegistered =
            typeof message === 'string' &&
            /email.*already\s+(?:exists|registered|in use|taken)/i.test(message);
          if (error.status === 409 || alreadyRegistered) {
            return of({ emailAlreadyRegistered: true });
          }
        }

        return of({ emailVerificationFailed: true });
      }),
    );
  }
}
