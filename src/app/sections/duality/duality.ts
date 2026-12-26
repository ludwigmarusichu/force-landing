import { Component } from '@angular/core';
import { CONTENT } from '../../core/content';
import { ImageCompare } from '../../shared/image-compare/image-compare';

@Component({
  imports: [ImageCompare],
  selector: 'app-duality',
  styleUrl: './duality.scss',
  template: `
    <section class="duality">
      <h2 class="heading">{{ text.title }}</h2>
      <div class="side dark">
        <h3>{{ text.dark.title }}</h3>
        <p>{{ text.dark.text }}</p>
      </div>
      <app-image-compare [light]="text.compare.light" [dark]="text.compare.dark" [hint]="text.compare.hint" />
      <div class="side light">
        <h3>{{ text.light.title }}</h3>
        <p>{{ text.light.text }}</p>
      </div>
    </section>
  `,
})
export class Duality {
  protected readonly text = CONTENT.duality;
}
