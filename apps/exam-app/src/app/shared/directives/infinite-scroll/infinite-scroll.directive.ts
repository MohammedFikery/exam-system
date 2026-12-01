import { afterNextRender, DestroyRef, Directive, effect, ElementRef, inject, input, output, signal } from '@angular/core';

@Directive({
  selector: '[appInfiniteScroll]',
})
export class InfiniteScrollDirective {
  private readonly elementRef = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly destroyRef = inject(DestroyRef);

  readonly loading = input(false);
  readonly hasMore = input(true);
  readonly disabled = input(false);

  readonly root = input<HTMLElement | null>(null);
  readonly rootMargin = input('0px 0px 200px 0px');

  readonly loadMore = output<void>();

  private readonly ready = signal(false);

  constructor() {
    afterNextRender(() => {
      this.ready.set(true);
    });

    effect((onCleanup) => {
      const ready = this.ready();
      const loading = this.loading();
      const hasMore = this.hasMore();
      const disabled = this.disabled();
      const root = this.root();
      const rootMargin = this.rootMargin();

      if (!ready || loading || !hasMore || disabled || typeof IntersectionObserver === 'undefined') {
        return;
      }

      let requested = false;

      const observer = new IntersectionObserver(
        (entries) => {
          if (requested || this.destroyRef.destroyed || this.loading() || this.disabled() || !this.hasMore()) {
            return;
          }

          if (entries.some((entry) => entry.isIntersecting)) {
            requested = true;

            observer.disconnect();

            this.loadMore.emit();
          }
        },
        {
          root,
          rootMargin,
          threshold: 0,
        },
      );

      observer.observe(this.elementRef.nativeElement);

      onCleanup(() => {
        observer.disconnect();
      });
    });
  }
}
