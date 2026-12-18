import { TranslatePipe } from '@ngx-translate/core';
import { Component, inject } from '@angular/core';
import { type AbstractControl, FormBuilder, ReactiveFormsModule, type ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { RegistrationStepsComponent } from '@auth/components/registration-steps.component';
import { RegistrationStateService } from '@core/services/auth/registration-state.service';
import { IconComponent, InputComponent } from '@shared/ui';

function requiredTrimmed(control: AbstractControl): ValidationErrors | null {
  const value = control.value;

  if (typeof value !== 'string' || !value.trim()) {
    return { required: true };
  }

  return null;
}

@Component({
  selector: 'app-personal-details',
  imports: [TranslatePipe, ReactiveFormsModule, RouterLink, IconComponent, RegistrationStepsComponent, InputComponent],
  templateUrl: './personal-details.component.html',
})
export class PersonalDetailsComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly registrationState = inject(RegistrationStateService);

  readonly email = this.registrationState.email.asReadonly();

  readonly form = this.fb.nonNullable.group({
    firstName: ['', [Validators.required, requiredTrimmed]],
    lastName: ['', [Validators.required, requiredTrimmed]],
    username: ['', [Validators.required, requiredTrimmed]],
    phone: [''],
  });

  constructor() {
    const email = this.registrationState.email();

    if (!email || !this.registrationState.isEmailVerified(email)) {
      void this.router.navigate(['/auth/register'], {
        replaceUrl: true,
      });
      return;
    }

    const savedDetails = this.registrationState.personalDetails();

    if (savedDetails) {
      this.form.patchValue(savedDetails);
    }
  }

  submit(): void {
    const email = this.registrationState.email();

    if (!email || !this.registrationState.isEmailVerified(email)) {
      void this.router.navigate(['/auth/register'], {
        replaceUrl: true,
      });
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { firstName, lastName, username, phone } = this.form.getRawValue();

    this.registrationState.setPersonalDetails({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      username: username.trim(),
      phone: phone.trim(),
    });

    void this.router.navigate(['/auth/create-password']);
  }
}
