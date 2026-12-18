import { TranslatePipe } from '@ngx-translate/core';
import { Component, inject } from '@angular/core';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { DialogComponent } from '@shared/dialog/dialog.component';
import { FormButtonComponent } from '@shared/components/form-button/form-button.component';
import { IconComponent } from '@shared/components/icon/icon.component';
import type { DeleteConfirmationData } from './interfaces/delete-confirmation-data.interface';

@Component({
  selector: 'app-delete-confirmation-dialog',
  imports: [TranslatePipe, DialogComponent, FormButtonComponent, IconComponent],
  templateUrl: './delete-confirmation-dialog.component.html',
})
export class DeleteConfirmationDialogComponent {
  protected readonly data = inject<DeleteConfirmationData>(MAT_DIALOG_DATA);

  private readonly dialogRef = inject(MatDialogRef<DeleteConfirmationDialogComponent, boolean>);

  protected confirm(): void {
    this.dialogRef.close(true);
  }

  protected cancel(): void {
    this.dialogRef.close(false);
  }
}
