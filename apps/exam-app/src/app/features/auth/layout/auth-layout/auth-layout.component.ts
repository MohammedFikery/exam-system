import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { IconComponent } from '@shared/ui';

@Component({
  selector: "app-auth-layout",
  imports: [RouterOutlet, IconComponent],
  templateUrl: "./auth-layout.component.html",
})
export class AuthLayoutComponent {}
