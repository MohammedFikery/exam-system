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
  readonly personalDetails = signal<PersonalDetails | null>(null);

  setEmail(email: string): void {
    this.email.set(email.trim());
  }

  setPersonalDetails(details: PersonalDetails): void {
    this.personalDetails.set(details);
  }

  clear(): void {
    this.email.set(null);
    this.personalDetails.set(null);
  }
}
