import { Injectable, inject, signal } from '@angular/core';
import { NgxSpinnerService } from 'ngx-spinner';

@Injectable({
  providedIn: 'root',
})
export class LoadingService {
  private readonly spinner = inject(NgxSpinnerService);

  private readonly activeRequests = signal(0);

  readonly isLoading = this.activeRequests.asReadonly();

  show(): void {
    const currentCount = this.activeRequests();

    this.activeRequests.set(currentCount + 1);

    if (currentCount === 0) {
      void this.spinner.show();
    }
  }

  hide(): void {
    const currentCount = this.activeRequests();

    if (currentCount === 0) {
      return;
    }

    const nextCount = currentCount - 1;

    this.activeRequests.set(nextCount);

    if (nextCount === 0) {
      void this.spinner.hide();
    }
  }
}
