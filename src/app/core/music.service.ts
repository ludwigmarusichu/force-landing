import { Injectable, signal } from '@angular/core';
import { CONTENT } from './content';

@Injectable({ providedIn: 'root' })
export class MusicService {
  readonly playing = signal(false);
  readonly failed = signal(false);

  private readonly audio = this.createAudio();

  /** Debe llamarse desde un toque o clic para que el navegador permita el audio. */
  play(): void {
    // Si el navegador lo bloquea, el botón queda en pausa y se puede volver a tocar.
    this.audio.play().catch(() => this.playing.set(false));
  }

  toggle(): void {
    if (this.playing()) {
      this.audio.pause();
    } else {
      this.play();
    }
  }

  private createAudio(): HTMLAudioElement {
    const audio = new Audio(CONTENT.music.src);
    audio.loop = true;
    audio.preload = 'auto';
    audio.addEventListener('playing', () => this.playing.set(true));
    audio.addEventListener('pause', () => this.playing.set(false));
    audio.addEventListener('error', () => this.failed.set(true));
    return audio;
  }
}
