import { Component, input, signal } from '@angular/core';

interface Side {
  src: string;
  label: string;
  alt: string;
}

/** Dos fotos superpuestas: el divisor descubre una u otra. */
@Component({
  selector: 'app-image-compare',
  styleUrl: './image-compare.scss',
  template: `
    <div
      class="frame"
      [style.--pos.%]="position()"
      (pointerdown)="grab($event)"
      (pointermove)="drag($event)"
      (click)="move($event)"
    >
      <img class="light" [src]="light().src" [alt]="light().alt" draggable="false" />
      <div class="dark">
        <img [src]="dark().src" [alt]="dark().alt" draggable="false" />
      </div>
      <span class="tag left" aria-hidden="true">{{ dark().label }}</span>
      <span class="tag right" aria-hidden="true">{{ light().label }}</span>
      <span class="handle" aria-hidden="true">⇆</span>
      <!-- Para moverlo con el teclado -->
      <input
        type="range"
        min="0"
        max="100"
        [value]="position()"
        (input)="position.set(+$any($event.target).value)"
        [attr.aria-label]="hint()"
      />
    </div>
    <small>{{ hint() }}</small>
  `,
})
export class ImageCompare {
  readonly light = input.required<Side>();
  readonly dark = input.required<Side>();
  readonly hint = input('');
  protected readonly position = signal(50);

  protected grab(event: PointerEvent): void {
    (event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
  }

  protected drag(event: PointerEvent): void {
    if ((event.currentTarget as HTMLElement).hasPointerCapture(event.pointerId)) {
      this.move(event);
    }
  }

  protected move(event: MouseEvent): void {
    const box = (event.currentTarget as HTMLElement).getBoundingClientRect();
    const percent = ((event.clientX - box.left) / box.width) * 100;
    this.position.set(Math.min(100, Math.max(0, percent)));
  }
}
