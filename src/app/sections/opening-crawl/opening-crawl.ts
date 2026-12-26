import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  output,
  viewChild,
} from '@angular/core';
import { CONTENT } from '../../core/content';

// Velocidad de lectura: súbela para que el texto pase más rápido.
const PIXELS_PER_SECOND = 42;

// Deben coincidir con opening-crawl.scss (perspective, rotateX y translateY).
const PERSPECTIVE = 380;
const TILT = (24 * Math.PI) / 180;
const START = 0.12;
const END = 0.9;

@Component({
  selector: 'app-opening-crawl',
  styleUrl: './opening-crawl.scss',
  template: `
    <section class="crawl">
      <div class="stage">
        <div #roll class="roll">
          <h1>{{ text.title }}</h1>
          @for (paragraph of text.paragraphs; track $index) {
            <p>{{ paragraph }}</p>
          }
        </div>
      </div>
      <button type="button" class="btn skip" (click)="finish()">{{ text.skip }} ↓</button>
    </section>
  `,
})
export class OpeningCrawl {
  readonly done = output();
  protected readonly text = CONTENT.crawl;
  private readonly roll = viewChild.required<ElementRef<HTMLElement>>('roll');
  private timer?: ReturnType<typeof setInterval>;

  constructor() {
    inject(DestroyRef).onDestroy(() => clearInterval(this.timer));

    afterNextRender(async () => {
      await document.fonts?.ready;
      const el = this.roll().nativeElement;
      // La duración depende del largo del texto y de la pantalla.
      const seconds = (el.offsetHeight + window.innerHeight) / PIXELS_PER_SECOND;
      el.style.animationDuration = `${Math.round(seconds)}s`;

      // Sin animación (movimiento reducido) no se avanza solo.
      if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
      this.timer = setInterval(() => this.check(el), 250);
    });
  }

  protected finish(): void {
    clearInterval(this.timer);
    this.done.emit();
  }

  /**
   * Avanza cuando el final del texto (los puntos) pasa la mitad de la pantalla.
   * Se calcula con la geometría de la animación porque getBoundingClientRect no es
   * fiable con la perspectiva mientras el texto está muy abajo.
   */
  private check(el: HTMLElement): void {
    const progress = el.getAnimations()[0]?.effect?.getComputedTiming().progress ?? 1;
    const view = window.innerHeight;
    const stage = el.parentElement!.clientHeight;
    const last = el.lastElementChild as HTMLElement;

    const from = -START * view;
    const to = -el.offsetHeight - END * view;
    // Distancia del final del texto al punto de giro, sobre el plano inclinado.
    const end = last.offsetTop + last.offsetHeight + from + (to - from) * progress;
    const middle = view / 2 - stage / 2;
    const target =
      (PERSPECTIVE * (middle - stage / 2)) /
      (PERSPECTIVE * Math.cos(TILT) + middle * Math.sin(TILT));
    if (end > target) return;

    // Si la persona ya bajó por su cuenta, no se le mueve la página.
    const stillWatching = window.scrollY < view / 2;
    clearInterval(this.timer);
    if (stillWatching) this.done.emit();
  }
}
