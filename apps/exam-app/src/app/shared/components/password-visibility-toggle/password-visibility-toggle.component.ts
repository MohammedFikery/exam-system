import { TranslatePipe } from '@ngx-translate/core';
import { booleanAttribute, Component, computed, input, signal } from '@angular/core';

import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-password-visibility-toggle',
  exportAs: 'passwordVisibilityToggle',
  imports: [TranslatePipe, IconComponent],
  host: { class: 'flex h-full shrink-0' },
  template: `
    <button
      type="button"
      class="text-text-muted hover:text-primary flex h-full cursor-pointer items-center justify-center transition-colors"
      [class.px-3]="compact()"
      [class.px-4]="!compact()"
      [attr.aria-label]="(visible() ? 'hide' : 'show') | translate"
      [attr.aria-pressed]="visible()"
      (click)="toggle()"
    >
      <app-icon [name]="visible() ? 'EyeOff' : 'Eye'" [size]="compact() ? 18 : 20" aria-hidden="true" />
    </button>
  `,
})
export class PasswordVisibilityToggleComponent {
  readonly compact = input(false, { transform: booleanAttribute });
  protected readonly visible = signal(false);
  readonly inputType = computed(() => (this.visible() ? 'text' : 'password'));

  protected toggle(): void {
    this.visible.update((visible) => !visible);
  }
}
