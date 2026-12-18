import { Component, computed, DestroyRef, inject, signal, type OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

import { filter, finalize, switchMap } from 'rxjs';

import type { RegisteredUser } from '@auth/contracts';
import { AuthStateService } from '@core/services/auth/auth-state.service';
import { UserService } from '@core/services/users/user.service';

import { AppDialogService, IconComponent } from '@shared/ui';
import { InputComponent } from '@shared/components/input/input.component';
import { FormButtonComponent } from '@shared/components/form-button/form-button.component';

import type { UpdateProfileRequest } from '../../contracts';
import { ChangeEmailDialogComponent } from './dialogs/change-email/change-email-dialog.component';

@Component({
  selector: 'app-profile',
  imports: [ReactiveFormsModule, InputComponent, FormButtonComponent, IconComponent],
  templateUrl: './profile.component.html',
  host: {
    class: 'block w-full',
  },
})
export class ProfileComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly dialog = inject(AppDialogService);
  private readonly userService = inject(UserService);
  private readonly authState = inject(AuthStateService);
  private readonly router = inject(Router);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly isLoading = signal(false);
  protected readonly isSaving = signal(false);
  protected readonly isDeleting = signal(false);
  protected readonly isChangingEmail = signal(false);
  protected readonly isProfileLoaded = signal(false);

  protected readonly errorMessage = signal<string | null>(null);
  protected readonly successMessage = signal<string | null>(null);

  protected readonly isBusy = computed(
    () => this.isLoading() || this.isSaving() || this.isDeleting() || this.isChangingEmail(),
  );

  protected readonly form = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    username: [
      {
        value: '',
        disabled: true,
      },
    ],
    email: [''],
    phone: ['', [Validators.required, Validators.pattern(/^1[0125]\d{8}$/)]],
  });

  ngOnInit(): void {
    this.loadProfile();
  }

  protected loadProfile(): void {
    if (this.isBusy()) {
      return;
    }

    const token = this.getSessionToken();

    if (!token) {
      return;
    }

    this.clearMessages();
    this.isLoading.set(true);
    this.isProfileLoaded.set(false);

    this.userService
      .getProfile()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => this.isLoading.set(false)),
      )
      .subscribe({
        next: ({ user }) => {
          if (!this.syncUser(user, token)) {
            return;
          }

          this.patchProfile(user);
          this.isProfileLoaded.set(true);
        },
        error: () => {
          this.errorMessage.set('Unable to load your profile. Please try again.');
        },
      });
  }

  protected saveChanges(): void {
    if (!this.canPerformAction()) {
      return;
    }

    this.clearMessages();

    const { firstName, lastName, phone } = this.form.getRawValue();

    if (this.form.invalid || !firstName.trim() || !lastName.trim()) {
      this.form.markAllAsTouched();

      this.errorMessage.set('Please enter valid profile information.');

      return;
    }

    if (this.form.pristine) {
      return;
    }

    const token = this.getSessionToken();

    if (!token) {
      return;
    }

    const request: UpdateProfileRequest = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      phone: `0${phone.trim()}`,
    };
    this.isSaving.set(true);
    this.form.disable({ emitEvent: false });

    this.userService
      .updateProfile(request)
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.isSaving.set(false);
          this.enableEditableControls();
        }),
      )
      .subscribe({
        next: ({ user }) => {
          if (!this.syncUser(user, token)) {
            return;
          }

          this.patchProfile(user);

          this.successMessage.set('Your profile has been updated successfully.');
        },
        error: () => {
          this.errorMessage.set('Unable to update your profile. Please try again.');
        },
      });
  }

  protected deleteAccount(): void {
    if (!this.canPerformAction()) {
      return;
    }

    const token = this.getSessionToken();

    if (!token) {
      return;
    }

    this.clearMessages();
    this.isDeleting.set(true);
    this.form.disable({ emitEvent: false });

    this.dialog
      .confirmDelete('Are you sure you want to delete your account?')
      .pipe(
        filter((confirmed) => confirmed && this.authState.getValidToken() === token),
        switchMap(() => this.userService.deleteAccount()),
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.isDeleting.set(false);
          this.enableEditableControls();
        }),
      )
      .subscribe({
        next: () => {
          if (this.authState.token() !== token) {
            return;
          }

          this.authState.clearSession();

          void this.router.navigate(['/auth/login'], {
            replaceUrl: true,
          });
        },
        error: () => {
          this.errorMessage.set('Unable to delete your account. Please try again.');
        },
      });
  }

  protected changeEmail(): void {
    if (!this.canPerformAction()) {
      return;
    }

    const token = this.getSessionToken();

    if (!token) {
      return;
    }

    this.clearMessages();
    this.isChangingEmail.set(true);
    this.form.disable({ emitEvent: false });

    this.dialog
      .open(ChangeEmailDialogComponent, {
        size: 'md',
        ariaLabel: 'Change Email',
      })
      .afterClosed()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        finalize(() => {
          this.isChangingEmail.set(false);
          this.enableEditableControls();
        }),
      )
      .subscribe(() => {
        if (this.authState.token() !== token) {
          return;
        }

        const user = this.authState.user();

        if (user) {
          this.form.controls.email.setValue(user.email, {
            emitEvent: false,
          });
        }
      });
  }

  private patchProfile(user: RegisteredUser): void {
    this.form.patchValue(
      {
        firstName: user.firstName,
        lastName: user.lastName,
        username: user.username,
        email: user.email,
        phone: user.phone.replace(/^0/, ''),
      },
      { emitEvent: false },
    );

    this.form.markAsPristine();
    this.form.markAsUntouched();
  }

  private syncUser(user: RegisteredUser, expectedToken: string): boolean {
    if (this.authState.updateUser(user, expectedToken)) {
      return true;
    }

    if (!this.authState.getValidToken()) {
      void this.router.navigate(['/auth/login'], {
        replaceUrl: true,
      });

      return false;
    }

    this.errorMessage.set('Your session has changed. Please reload the page.');

    return false;
  }

  private getSessionToken(): string | null {
    const token = this.authState.getValidToken();

    if (!token) {
      void this.router.navigate(['/auth/login'], {
        replaceUrl: true,
      });
    }

    return token;
  }

  private enableEditableControls(): void {
    const { firstName, lastName, email, phone } = this.form.controls;

    firstName.enable({ emitEvent: false });
    lastName.enable({ emitEvent: false });
    email.enable({ emitEvent: false });
    phone.enable({ emitEvent: false });
  }

  private canPerformAction(): boolean {
    return this.isProfileLoaded() && !this.isBusy();
  }

  private clearMessages(): void {
    this.errorMessage.set(null);
    this.successMessage.set(null);
  }
}
