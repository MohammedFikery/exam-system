import { Component, inject } from '@angular/core';
import { MatMenuModule } from '@angular/material/menu';
import { TranslatePipe } from '@ngx-translate/core';
import { DisplayPreferencesService } from '@core/i18n/display-preferences.service';
import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-display-controls',
  imports: [IconComponent, MatMenuModule, TranslatePipe],
  host: { class: 'flex shrink-0 items-center gap-1 text-text-primary' },
  templateUrl: './display-controls.component.html',
})
export class DisplayControlsComponent {
  protected readonly languages = ['en', 'ar'] as const;
  protected readonly preferences = inject(DisplayPreferencesService);
}
