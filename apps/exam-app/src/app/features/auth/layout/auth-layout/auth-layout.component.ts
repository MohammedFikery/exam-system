import { TranslatePipe } from '@ngx-translate/core';
import { DisplayControlsComponent } from '@shared/components/display-controls/display-controls.component';
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { IconComponent } from '@shared/ui';

@Component({
  selector: "app-auth-layout",
  imports: [TranslatePipe, DisplayControlsComponent, RouterOutlet, IconComponent],
  templateUrl: "./auth-layout.component.html",
})
export class AuthLayoutComponent {}
