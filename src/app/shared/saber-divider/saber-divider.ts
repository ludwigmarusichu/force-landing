import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  input,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-saber-divider',
  host: { 'aria-hidden': 'true', '[class.on]': 'on()', '[style.--blade]': 'color()' },
  template: '<span class="hilt"></span><span class="blade"></span>',
  styles: `
    :host {
      display: flex;
      align-items: center;
      width: min(560px, 82vw);
      margin: 24px auto;
    }
    .hilt {
      width: 56px;
      height: 14px;
      border-radius: 3px;
      background: repeating-linear-gradient(90deg, #ddd 0 6px, #555 6px 10px);
    }
    .blade {
      flex: 1;
      height: 6px;
      border-radius: 0 6px 6px 0;
      background: #fff;
      box-shadow:
        0 0 8px 2px var(--blade),
        0 0 24px 6px var(--blade);
      transform: scaleX(0);
      transform-origin: left;
      transition: transform 0.7s ease-out;
    }
    :host(.on) .blade {
      transform: scaleX(1);
    }
    @media (prefers-reduced-motion: reduce) {
      .blade {
        transition: none;
      }
    }
  `,
})
export class SaberDivider {
  readonly color = input('#ff2b3a');
  protected readonly on = signal(false);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      if (!('IntersectionObserver' in window)) {
        this.on.set(true);
        return;
      }
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting) this.on.set(true);
      });
      observer.observe(el);
      destroyRef.onDestroy(() => observer.disconnect());
    });
  }
}
