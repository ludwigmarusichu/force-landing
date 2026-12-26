import { Component, DestroyRef, ElementRef, afterNextRender, inject, viewChild } from '@angular/core';

@Component({
  selector: 'app-starfield',
  template: '<canvas #canvas aria-hidden="true"></canvas>',
  styles: `
    canvas {
      position: fixed;
      inset: 0;
      z-index: -1;
      width: 100vw;
      height: 100lvh;
    }
  `,
})
export class Starfield {
  private readonly canvas = viewChild.required<ElementRef<HTMLCanvasElement>>('canvas');

  constructor() {
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => {
      const el = this.canvas().nativeElement;
      const ctx = el.getContext('2d');
      if (!ctx) return;

      const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      const stars = Array.from({ length: 260 }, () => ({
        x: Math.random(),
        y: Math.random(),
        z: Math.random(),
      }));
      let frame = 0;
      let last = 0;

      const draw = (time: number) => {
        const step = last ? Math.min(time - last, 50) : 0;
        last = time;
        ctx.clearRect(0, 0, el.width, el.height);
        for (const s of stars) {
          s.y = (s.y + step * 0.000006 * (0.3 + s.z)) % 1;
          ctx.globalAlpha = 0.25 + s.z * 0.75;
          ctx.fillStyle = '#fff';
          const size = (0.5 + s.z * 1.4) * Math.min(devicePixelRatio, 2);
          ctx.fillRect(s.x * el.width, s.y * el.height, size, size);
        }
        if (!still) frame = requestAnimationFrame(draw);
      };

      const restart = () => {
        cancelAnimationFrame(frame);
        last = 0;
        if (!document.hidden) frame = requestAnimationFrame(draw);
      };
      const resize = () => {
        const dpr = Math.min(devicePixelRatio, 2);
        el.width = el.clientWidth * dpr;
        el.height = el.clientHeight * dpr;
        restart();
      };

      resize();
      window.addEventListener('resize', resize);
      document.addEventListener('visibilitychange', restart);
      destroyRef.onDestroy(() => {
        cancelAnimationFrame(frame);
        window.removeEventListener('resize', resize);
        document.removeEventListener('visibilitychange', restart);
      });
    });
  }
}
