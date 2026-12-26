import { Component, signal } from '@angular/core';
import { SafeUrl } from '@angular/platform-browser';
import { CONTENT } from '../../core/content';
import { KeyModal } from '../../shared/key-modal/key-modal';

@Component({
  imports: [KeyModal],
  selector: 'app-download',
  styleUrl: './download.scss',
  template: `
    <section class="farewell">
      <h2>{{ farewell.title }}</h2>
      <p>{{ farewell.text }}</p>
      <p class="sign">— {{ sender }}</p>
      <p class="intro">{{ download.intro }}</p>
      <button type="button" class="btn" (click)="modal.show()">◈ {{ download.button }}</button>
    </section>
    <app-key-modal #modal [fileUrl]="fileUrl()" (unlocked)="fileUrl.set($event)" />
  `,
})
export class Download {
  protected readonly farewell = CONTENT.farewell;
  protected readonly download = CONTENT.download;
  protected readonly sender = CONTENT.sender;
  protected readonly fileUrl = signal<SafeUrl | null>(null);
}
