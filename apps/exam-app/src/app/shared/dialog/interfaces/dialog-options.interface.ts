import type { DialogSize } from '@shared/dialog/dialog.types';

export interface DialogOptions<D = unknown> {
  readonly size?: DialogSize;
  readonly width?: string;
  readonly data?: D;
  readonly disableClose?: boolean;
  readonly ariaLabel?: string;
}
