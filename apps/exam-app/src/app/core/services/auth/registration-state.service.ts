import { Injectable, signal } from '@angular/core';

export interface PersonalDetails {
  firstName: string;
  lastName: string;
  username: string;
  phone: string;
}

@Injectable({ providedIn: 'root' })
export class RegistrationStateService {
  readonly email = signal<string | null>(null);
  readonly verifiedEmail = signal<string | null>(null);
  readonly personalDetails = signal<PersonalDetails | null>(null);

  setEmail(email: string): void {
    const normalizedEmail = email.trim();

    if (this.email() !== normalizedEmail) {
      this.verifiedEmail.set(null);
      this.personalDetails.set(null);
    }

    this.email.set(normalizedEmail);
  }

  markEmailVerified(email: string): void {
    const normalizedEmail = email.trim();

    if (this.email() !== normalizedEmail) {
      this.setEmail(normalizedEmail);
    }

    this.verifiedEmail.set(normalizedEmail);
  }

  isEmailVerified(email: string): boolean {
    return !!email && this.email() === email.trim() && this.verifiedEmail() === email.trim();
  }

  setPersonalDetails(details: PersonalDetails): void {
    this.personalDetails.set(details);
  }

  clear(): void {
    this.email.set(null);
    this.verifiedEmail.set(null);
    this.personalDetails.set(null);
  }
}
