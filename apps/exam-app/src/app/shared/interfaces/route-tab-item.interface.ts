import type { AppIconName } from '@shared/components/icon/icon.registry';

export interface RouteTabItem {
  readonly label: string;
  readonly route: string;
  readonly icon?: AppIconName;
  readonly exact?: boolean;
}
