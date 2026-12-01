import { Component, input, output } from '@angular/core';
import { IconComponent } from '../icon/icon.component';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-user-profile-menu',
  imports: [MatMenuModule, IconComponent],
  templateUrl: './user-profile-menu.component.html',
  styleUrl: './user-profile-menu.component.scss',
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
