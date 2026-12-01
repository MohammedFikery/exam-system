import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { BrandLogoComponent } from '../brand-logo/brand-logo.component';
import { SidebarNavItemComponent } from '../sidebar-nav-item/sidebar-nav-item.component';
import type { SidebarNavItem } from './sidebar-nav-item.model';

@Component({
  selector: 'app-sidebar',
  imports: [BrandLogoComponent, SidebarNavItemComponent],
  templateUrl: './sidebar.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex h-full min-h-0 flex-col p-6 xl:p-10',
  },
})
export class SidebarComponent {
  readonly navigationItems = input.required<readonly SidebarNavItem[]>();
  readonly companyLogoSrc = input<string | null>(null);
}
