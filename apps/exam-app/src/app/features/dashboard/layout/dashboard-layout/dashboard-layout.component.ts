import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs';

import { AuthStateService } from '../../../../core/services/auth/auth-state.service';
import { SidebarComponent } from '../../../../shared/components/sidebar/sidebar.component';
import type { SidebarNavItem } from '../../../../shared/components/sidebar/sidebar-nav-item.model';
import { UserProfileMenuComponent } from '../../../../shared/components/user-profile-menu/user-profile-menu.component';
import { BreadcrumbComponent } from '../../../../shared/components/breadcrumb/breadcrumb.component';
import type { BreadcrumbItem } from '../../../../shared/components/breadcrumb/breadcrumb-item.model';

@Component({
  selector: 'app-dashboard-layout',
  imports: [RouterOutlet, SidebarComponent, UserProfileMenuComponent, BreadcrumbComponent],
  templateUrl: './dashboard-layout.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'flex min-h-dvh flex-col bg-dashboard-background lg:h-dvh lg:flex-row lg:overflow-hidden',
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
