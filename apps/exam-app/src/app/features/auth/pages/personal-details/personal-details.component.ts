import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { IconComponent } from '../../../../shared/components/icon/icon.component';
import { RegistrationStepsComponent } from '../../components/registration-steps.component';
import { RegistrationStateService } from '../../../../core/services/registration-state.service';

@Component({
  selector: 'app-personal-details',
  imports: [ReactiveFormsModule, RouterLink, IconComponent, RegistrationStepsComponent],
  templateUrl: './personal-details.component.html',
  styleUrl: './personal-details.component.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PersonalDetailsComponent {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly registrationState = inject(RegistrationStateService);
  readonly email = this.registrationState.email.asReadonly();
  readonly form = this.fb.nonNullable.group({
    firstName: ['', Validators.required],
    lastName: ['', Validators.required],
    username: ['', Validators.required],
    phone: [''],
  });

  constructor() {
    const email = this.route.snapshot.queryParamMap.get('email')?.trim();

    if (email) {
      this.registrationState.setEmail(email);
    }

    const savedDetails = this.registrationState.personalDetails();

    if (savedDetails) {
      this.form.patchValue(savedDetails);
    }
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const email = this.registrationState.email();

    if (!email) {
      void this.router.navigate(['/auth/register']);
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
