import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { IconComponent } from '../icon/icon.component';
import type { AppIconName } from '../icon/icon.registry';

@Component({
  selector: 'app-sidebar-nav-item',
  imports: [RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './sidebar-nav-item.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'block',
  },
})
export class SidebarNavItemComponent {
  readonly label = input.required<string>();
  readonly icon = input.required<AppIconName>();
  readonly route = input.required<string>();
  readonly exact = input(false);
}
