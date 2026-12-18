import { TranslatePipe } from '@ngx-translate/core';
import {
  booleanAttribute,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  numberAttribute,
  type OnInit,
  output,
  signal,
} from '@angular/core';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { timer, takeWhile, map, type Subscription } from 'rxjs';

@Component({
  imports: [TranslatePipe],
  selector: 'app-otp-resend',
  templateUrl: './otp-resend.component.html',
  host: {
    class: 'block w-full',
  },
})
export class OtpResendComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);

  readonly duration = input(60, {
    transform: numberAttribute,
  });

  readonly autoStart = input(true, {
    transform: booleanAttribute,
  });

  readonly disabled = input(false, {
    transform: booleanAttribute,
  });

  readonly resend = output<void>();

  protected readonly remainingSeconds = signal(0);

  protected readonly isCountingDown = computed(() => this.remainingSeconds() > 0);

  protected readonly canResend = computed(() => !this.disabled() && !this.isCountingDown());

  private countdownSubscription?: Subscription;

  ngOnInit(): void {
    if (this.autoStart()) {
      this.restart();
    }
  }

  restart(): void {
    this.countdownSubscription?.unsubscribe();

    const duration = this.duration();

    const seconds = Number.isFinite(duration) ? Math.max(0, Math.ceil(duration)) : 60;

    this.remainingSeconds.set(seconds);

    if (seconds === 0) {
      return;
    }

    const deadline = Date.now() + seconds * 1000;

    this.countdownSubscription = timer(0, 1000)
      .pipe(
        map(() => Math.max(0, Math.ceil((deadline - Date.now()) / 1000))),
        takeWhile((remaining) => remaining > 0, true),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((remaining) => {
        this.remainingSeconds.set(remaining);
      });
  }

  protected requestResend(): void {
    if (!this.canResend()) {
      return;
    }

    this.resend.emit();
  }
}
