import { Component, ElementRef, inject, signal, viewChild } from '@angular/core';
import { MusicService } from './core/music.service';
import { Download } from './sections/download/download';
import { Duality } from './sections/duality/duality';
import { Episodes } from './sections/episodes/episodes';
import { IntroGate } from './sections/intro-gate/intro-gate';
import { OpeningCrawl } from './sections/opening-crawl/opening-crawl';
import { HoloPlayer } from './shared/holo-player/holo-player';
import { SaberDivider } from './shared/saber-divider/saber-divider';
import { Starfield } from './shared/starfield/starfield';

@Component({
  imports: [
    Download,
    Duality,
    Episodes,
    IntroGate,
    OpeningCrawl,
    HoloPlayer,
    SaberDivider,
    Starfield,
  ],
  selector: 'app-root',
  templateUrl: './app.html',
})
export class App {
  private readonly music = inject(MusicService);
  private readonly story = viewChild<ElementRef<HTMLElement>>('story');
  protected readonly entered = signal(false);

  protected enter(): void {
    this.entered.set(true);
    this.music.play();
  }

  protected showStory(): void {
    this.story()?.nativeElement.scrollIntoView({ behavior: 'smooth' });
  }
}
