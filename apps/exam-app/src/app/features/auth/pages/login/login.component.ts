import { TranslatePipe } from '@ngx-translate/core';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { finalize } from 'rxjs';

import { AuthStateService } from '@core/services/auth/auth-state.service';
import { AuthService } from '@core/services/auth/auth.service';
import { NotificationService } from '@core/services/share/notification.service';
import { injectRequestErrorHandler } from '@core/utils/request-error-handler.util';
import { InputComponent, FormButtonComponent, PasswordVisibilityToggleComponent } from '@shared/ui';

@Component({
  selector: 'app-login',
  imports: [TranslatePipe, ReactiveFormsModule, RouterLink, FormButtonComponent, InputComponent, PasswordVisibilityToggleComponent],
  templateUrl: './login.component.html',
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly authState = inject(AuthStateService);
  private readonly notificationService = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly destroyRef = inject(DestroyRef);
  private readonly handleRequestError = injectRequestErrorHandler();

  readonly isSubmitting = signal(false);
  readonly errorMessage = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  submit(): void {
    if (this.isSubmitting()) {
      return;
    }

    this.errorMessage.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { username, password } = this.form.getRawValue();

    this.isSubmitting.set(true);
    this.authService
      .login(
        {
          username: username.trim(),
          password,
        },
      )
      .pipe(takeUntilDestroyed(this.destroyRef), finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        error: this.handleRequestError,
        next: (response) => {
          if (!response.status || response.code !== 200 || !response.payload?.token || !response.payload?.user) {
            this.errorMessage.set('invalidLogin');
            return;
          }

          const sessionCreated = this.authState.setSession(response.payload);

          if (!sessionCreated) {
            this.errorMessage.set('session');
            return;
          }

          this.notificationService.success('welcome', {name: response.payload.user.username});

          const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl');

          const safeReturnUrl = returnUrl && returnUrl.startsWith('/') && !returnUrl.startsWith('//') && !returnUrl.startsWith('/\\') ? returnUrl : '/';

          void this.router.navigateByUrl(safeReturnUrl);
        },
      });
  }
}
