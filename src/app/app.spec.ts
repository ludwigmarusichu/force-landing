import { TestBed } from '@angular/core/testing';
import { App } from './app';
import { CONTENT } from './core/content';
import { MusicService } from './core/music.service';

describe('App', () => {
  const music = {
    play: vi.fn(),
    toggle: vi.fn(),
    playing: () => false,
    failed: () => false,
  };

  async function render() {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [{ provide: MusicService, useValue: music }],
    }).compileComponents();
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    return { fixture, el: fixture.nativeElement as HTMLElement };
  }

  it('muestra la puerta de entrada antes que la historia', async () => {
    const { el } = await render();
    expect(el.textContent).toContain(CONTENT.gate.prelude);
    expect(el.querySelector('main')).toBeNull();
  });

  it('al entrar inicia la música y ofrece el PDF', async () => {
    const { fixture, el } = await render();
    el.querySelector<HTMLButtonElement>('app-intro-gate button')!.click();
    await fixture.whenStable();

    expect(music.play).toHaveBeenCalled();
    const link = el.querySelector<HTMLAnchorElement>('a[download]')!;
    expect(link.getAttribute('href')).toBe('downloads/sinfonia_de_la_fuerza_entradas.pdf');
    expect(el.querySelectorAll('app-episodes article').length).toBe(3);
  });
});
