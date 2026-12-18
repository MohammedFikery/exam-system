import { TranslateService } from '@ngx-translate/core';
import { inject, Injectable } from '@angular/core';

import { ToastrService } from 'ngx-toastr';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly translate = inject(TranslateService);
  private readonly toastr = inject(ToastrService);

  success(message: string, params?: Record<string, unknown>): void {
    this.toastr.success(this.translate.instant(message, params));
  }

  error(message: string): void {
    this.toastr.error(message);
  }

  warning(message: string): void {
    this.toastr.warning(this.translate.instant(message));
  }
}
