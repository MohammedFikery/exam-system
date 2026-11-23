import { Component, inject } from '@angular/core';
import { RouterLink, Router } from '@angular/router';
import { IconComponent } from '../../../../shared/components/icon/icon.component';

@Component({
  selector: 'app-password-reset-sent',
  imports: [RouterLink, IconComponent],
  templateUrl: './password-reset-sent.component.html',
  styleUrl: './password-reset-sent.component.css',
})
export class PasswordResetSentComponent {
  private readonly router = inject(Router);

  readonly email = (this.router.getCurrentNavigation()?.extras.state?.['email'] as string | undefined) ?? '';

  // The email will be supplied after a successful password reset request.
}
