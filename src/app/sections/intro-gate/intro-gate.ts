import { Component, output } from '@angular/core';
import { CONTENT } from '../../core/content';

@Component({
  selector: 'app-intro-gate',
  styleUrl: './intro-gate.scss',
  template: `
    <div class="gate">
      <p>{{ text.prelude }}</p>
      <button type="button" class="btn" (click)="enter.emit()">{{ text.button }}</button>
      <small>{{ text.hint }}</small>
    </div>
  `,
})
export class IntroGate {
  readonly enter = output();
  protected readonly text = CONTENT.gate;
}
