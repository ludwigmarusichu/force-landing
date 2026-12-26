import { Component, inject } from '@angular/core';
import { MusicService } from '../../core/music.service';

@Component({
  selector: 'app-holo-player',
  styleUrl: './holo-player.scss',
  template: `
    @if (!music.failed()) {
      <button
        type="button"
        class="btn"
        [attr.aria-pressed]="music.playing()"
        (click)="music.toggle()"
      >
        {{ music.playing() ? '❚❚ Pausar' : '♪ Música' }}
      </button>
    }
  `,
})
export class HoloPlayer {
  protected readonly music = inject(MusicService);
}
