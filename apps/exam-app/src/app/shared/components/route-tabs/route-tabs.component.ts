import { TranslatePipe } from '@ngx-translate/core';
import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

import { IconComponent } from '@shared/components/icon/icon.component';
import type { RouteTabItem } from '@shared/interfaces/route-tab-item.interface';

@Component({
  selector: 'app-route-tabs',
  imports: [TranslatePipe, RouterLink, RouterLinkActive, IconComponent],
  templateUrl: './route-tabs.component.html',
  host: {
    class: 'block w-full',
  },
})
export class RouteTabsComponent {
  readonly items = input.required<readonly RouteTabItem[]>();
  readonly ariaLabel = input('Navigation');
  readonly orientation = input<'vertical' | 'horizontal'>('vertical');
}
