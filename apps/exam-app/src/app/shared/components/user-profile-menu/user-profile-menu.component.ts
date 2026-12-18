import { TranslatePipe } from '@ngx-translate/core';
import { Component, input, output } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';

import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-user-profile-menu',
  imports: [TranslatePipe, MatMenuModule, IconComponent],
  templateUrl: './user-profile-menu.component.html',

  host: {
    class: 'block min-w-0',
  },
})
export class UserProfileMenuComponent {
  readonly name = input.required<string>();
  readonly email = input.required<string>();
  readonly accountSettings = output<void>();
  readonly logout = output<void>();
}
