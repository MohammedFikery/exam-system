import { DisplayControlsComponent } from '@shared/components/display-controls/display-controls.component';
import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';

import { filter, map } from 'rxjs';

import { AuthStateService } from '@core/services/auth/auth-state.service';
import type { BreadcrumbItem } from '@shared/interfaces/breadcrumb-item.interface';
import type { SidebarNavItem } from '@shared/interfaces/sidebar-nav-item.interface';
import { BreadcrumbComponent } from '@shared/components/breadcrumb/breadcrumb.component';
import { SidebarComponent } from '@shared/components/sidebar/sidebar.component';
import { UserProfileMenuComponent } from '@shared/components/user-profile-menu/user-profile-menu.component';

@Component({
  selector: 'app-dashboard-layout',
  imports: [DisplayControlsComponent, RouterOutlet, SidebarComponent, UserProfileMenuComponent, BreadcrumbComponent],
  templateUrl: './dashboard-layout.component.html',
  host: {
    class: 'flex h-dvh flex-col overflow-hidden bg-dashboard-background lg:flex-row',
  },
})
export class DashboardLayoutComponent {
  private readonly authState = inject(AuthStateService);
  private readonly router = inject(Router);

  readonly user = this.authState.user;

  readonly displayName = computed(() => {
    const user = this.user();

    return user?.firstName?.trim() || user?.username || '';
  });

  readonly navigationItems: readonly SidebarNavItem[] = [
    {
      label: 'diplomas',
      icon: 'GraduationCap',
      route: '/dashboard/diplomas',
    },
    {
      label: 'settings',
      icon: 'UserRound',
      route: '/dashboard/account-settings',
    },
  ];

  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    {
      initialValue: this.router.url,
    },
  );

  readonly breadcrumbItems = computed<readonly BreadcrumbItem[]>(() => {
    const currentPath = this.currentUrl().split(/[?#]/)[0];

    const activeItem = this.navigationItems.find((item) => currentPath === item.route || currentPath.startsWith(`${item.route}/`));

    return activeItem ? [{ label: activeItem.label, route: activeItem.route }] : [];
  });

  openAccountSettings(): void {
    void this.router.navigate(['/dashboard/account-settings']);
  }

  logout(): void {
    this.authState.clearSession();

    void this.router.navigate(['/auth/login'], {
      replaceUrl: true,
    });
  }
}
