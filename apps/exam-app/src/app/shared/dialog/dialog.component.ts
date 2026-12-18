import { TranslatePipe } from '@ngx-translate/core';
import { booleanAttribute, Component, inject, input } from '@angular/core';

import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';

import { IconComponent } from '@shared/components/icon/icon.component';

@Component({
  selector: 'app-dialog',
  imports: [TranslatePipe, MatDialogModule, IconComponent],
  templateUrl: './dialog.component.html',
  host: {
    class: 'flex min-h-0 flex-1 flex-col',
  },
})
export class DialogComponent {
  private readonly dialogRef = inject(MatDialogRef);

  readonly title = input<string>();
  readonly showCloseButton = input(true, {
    transform: booleanAttribute,
  });

  readonly showFooter = input(true, {
    transform: booleanAttribute,
  });

  protected close(): void {
    this.dialogRef.close();
  }
}
