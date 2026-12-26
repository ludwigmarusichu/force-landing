import { TestBed } from '@angular/core/testing';
import { MusicService } from './music.service';

describe('MusicService', () => {
  let audio: FakeAudio;

  class FakeAudio extends EventTarget {
    loop = false;
    preload = '';
    play = vi.fn(async () => void this.dispatchEvent(new Event('playing')));
    pause = vi.fn(() => void this.dispatchEvent(new Event('pause')));
    constructor(readonly src: string) {
      super();
      audio = this;
    }
  }

  beforeEach(() => vi.stubGlobal('Audio', FakeAudio));
  afterEach(() => vi.unstubAllGlobals());

  it('reproduce en bucle el MP3 del proyecto', () => {
    const music = TestBed.inject(MusicService);
    music.play();
    expect(audio.src).toBe('fates-sound-cut.mp3');
    expect(audio.loop).toBe(true);
    expect(music.playing()).toBe(true);
  });

  it('alterna entre pausa y reproducción', () => {
    const music = TestBed.inject(MusicService);
    music.toggle();
    music.toggle();
    expect(audio.pause).toHaveBeenCalledOnce();
    expect(music.playing()).toBe(false);
  });
});
