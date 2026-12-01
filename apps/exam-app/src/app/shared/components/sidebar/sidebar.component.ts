import { ChangeDetectionStrategy, Component } from '@angular/core';

import { BrandLogoComponent } from '../brand-logo/brand-logo.component';
import { SidebarNavItemComponent } from '../sidebar-nav-item/sidebar-nav-item.component';
import type { AppIconName } from '../icon/icon.registry';

interface SidebarNavItem {
  readonly label: string;
  readonly icon: AppIconName;
  readonly route: string;
}

@Component({
  selector: 'app-sidebar',
  imports: [BrandLogoComponent, SidebarNavItemComponent],
  templateUrl: './sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block rounded-2xl bg-sidebar-background p-5 sm:p-6',
  },
})
export class SidebarComponent {
  readonly navigationItems: readonly SidebarNavItem[] = [
    {
      label: 'Diplomas',
      icon: 'GraduationCap',
      route: '/dashboard/diplomas',
    },
    {
      label: 'Account Settings',
      icon: 'UserRound',
      route: '/dashboard/account-settings',
    },
  ];
}
