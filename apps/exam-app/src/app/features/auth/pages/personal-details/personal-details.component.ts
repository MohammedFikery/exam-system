import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

import { RegistrationStateService } from '../../../../core/services/auth/registration-state.service';
import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { InputComponent } from '../../../../shared/components/input/input.component';
import { RegistrationStepsComponent } from '../../components/registration-steps.component';

function requiredTrimmed(control: AbstractControl): ValidationErrors | null {
  const value = control.value;

  if (typeof value !== 'string' || !value.trim()) {
    return { required: true };
  }

  return null;
}

@Component({
  selector: 'app-personal-details',
  imports: [ReactiveFormsModule, RouterLink, IconComponent, RegistrationStepsComponent, InputComponent],
  templateUrl: './personal-details.component.html',
  styleUrl: './personal-details.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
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
