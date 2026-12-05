import type { AppIconName } from '@shared/components/icon/icon.registry';

export interface SidebarNavItem {
  readonly label: string;
  readonly icon: AppIconName;
  readonly route: string;
  readonly exact?: boolean;
}
