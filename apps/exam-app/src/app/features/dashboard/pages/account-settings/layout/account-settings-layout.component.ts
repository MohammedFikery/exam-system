import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';

import { AuthStateService } from '@core/services/auth/auth-state.service';
import { IconComponent } from '@shared/components/icon/icon.component';
import { PageHeaderComponent } from '@shared/components/page-header/page-header.component';
import { RouteTabsComponent } from '@shared/components/route-tabs/route-tabs.component';
import type { RouteTabItem } from '@shared/interfaces/route-tab-item.interface';
import { FormButtonComponent } from '@shared/ui';

@Component({
  selector: 'app-account-settings-layout',
  imports: [PageHeaderComponent, RouteTabsComponent, IconComponent, FormButtonComponent, RouterOutlet],
  templateUrl: './account-settings-layout.component.html',
  host: {
    class: 'block h-full min-h-0',
  },
})
export class AccountSettingsLayoutComponent {
  private readonly router = inject(Router);
  private readonly authState = inject(AuthStateService);

  protected readonly tabs: readonly RouteTabItem[] = [
    {
      label: 'Profile',
      route: '/dashboard/account-settings',
      icon: 'UserRound',
      exact: true,
    },
    {
      label: 'Change Password',
      route: '/dashboard/account-settings/change-password',
      icon: 'Lock',
      exact: true,
    },
  ];

  protected goBack(): void {
    void this.router.navigate(['/dashboard/diplomas']);
  }

  protected logout(): void {
    this.authState.clearSession();

    void this.router.navigate(['/auth/login'], {
      replaceUrl: true,
    });
  }
}
