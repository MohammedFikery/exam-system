import { TranslateService } from '@ngx-translate/core';
import { inject, Injectable } from '@angular/core';
import type { ComponentType } from '@angular/cdk/portal';

import { MatDialog, type MatDialogRef } from '@angular/material/dialog';

import { map, type Observable } from 'rxjs';

import { DeleteConfirmationDialogComponent } from '@shared/delete-confirmation-dialog/delete-confirmation-dialog.component';
import type { DeleteConfirmationData } from '@shared/delete-confirmation-dialog/interfaces/delete-confirmation-data.interface';

import { DIALOG_WIDTHS } from './dialog.types';
import type { DialogOptions } from './interfaces/dialog-options.interface';

@Injectable({
  providedIn: 'root',
})
export class AppDialogService {
  private readonly translate = inject(TranslateService);
  private readonly dialog = inject(MatDialog);

  open<T, D = unknown, R = unknown>(
    component: ComponentType<T>,
    options: DialogOptions<D> = {},
  ): MatDialogRef<T, R> {
    const size = options.size ?? 'md';
    const isFullScreen = size === 'full';

    return this.dialog.open<T, D, R>(component, {
      data: options.data,
      width: isFullScreen ? DIALOG_WIDTHS.full : (options.width ?? DIALOG_WIDTHS[size]),
      ariaLabel: options.ariaLabel ? this.translate.instant(options.ariaLabel) : undefined,
      direction: this.translate.currentLang() === 'ar' ? 'rtl' : 'ltr',
      backdropClass: 'app-dialog-backdrop',
      maxWidth: isFullScreen ? '100vw' : 'calc(100vw - 32px)',

      height: isFullScreen ? '100dvh' : undefined,

      maxHeight: isFullScreen ? '100dvh' : 'calc(100dvh - 32px)',

      disableClose: options.disableClose ?? false,
      autoFocus: 'dialog',
      restoreFocus: true,

      panelClass: ['app-dialog-panel', ...(isFullScreen ? ['app-dialog-full'] : [])],
    });
  }

  confirmDelete(message: string): Observable<boolean> {
    return this.open<DeleteConfirmationDialogComponent, DeleteConfirmationData, boolean>(
      DeleteConfirmationDialogComponent,
      {
        size: 'md',
        width: '560px',
        ariaLabel: 'deleteTitle',
        data: { message },
      },
    )
      .afterClosed()
      .pipe(map((result) => result === true));
  }
}
