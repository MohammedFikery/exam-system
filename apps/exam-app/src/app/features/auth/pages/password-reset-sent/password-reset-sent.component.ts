import { Component, inject } from '@angular/core';
import { Location } from '@angular/common';
import { RouterLink } from '@angular/router';

import { IconComponent } from '../../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-password-reset-sent',
  imports: [RouterLink, IconComponent],
  templateUrl: './password-reset-sent.component.html',
  styleUrl: './password-reset-sent.component.css',
})
export class PasswordResetSentComponent {
  private readonly location = inject(Location);

  readonly email = this.getEmail();

  private getEmail(): string {
    const state: unknown = this.location.getState();

    if (state === null || typeof state !== 'object' || !('email' in state) || typeof state.email !== 'string') {
      return '';
    }

    return state.email.trim();
  }
}
