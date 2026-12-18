import { TranslatePipe } from '@ngx-translate/core';
import { Component, input } from '@angular/core';

import { BrandLogoComponent } from '@shared/components/brand-logo/brand-logo.component';
import { SidebarNavItemComponent } from '@shared/components/sidebar-nav-item/sidebar-nav-item.component';
import type { SidebarNavItem } from '@shared/interfaces/sidebar-nav-item.interface';

@Component({
  selector: 'app-sidebar',
  imports: [TranslatePipe, BrandLogoComponent, SidebarNavItemComponent],
  templateUrl: './sidebar.component.html',
  host: {
    class: 'flex h-full min-h-0 flex-col p-6 xl:p-10',
  },
})
export class SidebarComponent {
  readonly navigationItems = input.required<readonly SidebarNavItem[]>();
  readonly companyLogoSrc = input<string | null>(null);
}
