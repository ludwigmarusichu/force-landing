import { Component } from '@angular/core';
import { CONTENT } from '../../core/content';

@Component({
  selector: 'app-episodes',
  styleUrl: './episodes.scss',
  template: `
    <section class="episodes">
      @for (episode of episodes; track episode.number) {
        <article [class.image-left]="'imageLeft' in episode">
          <div class="body">
            <span class="numeral" aria-hidden="true">{{ episode.number }}</span>
            <h2><small>Episodio {{ episode.number }}</small>{{ episode.title }}</h2>
            <p>{{ episode.text }}</p>
          </div>
          <img [src]="episode.image" [alt]="episode.alt" />
        </article>
      }
    </section>
  `,
})
export class Episodes {
  protected readonly episodes = CONTENT.episodes;
}
