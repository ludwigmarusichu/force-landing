import { Component } from '@angular/core';
import { CONTENT } from '../../core/content';

@Component({
  selector: 'app-download',
  styleUrl: './download.scss',
  template: `
    <section class="farewell">
      <h2>{{ farewell.title }}</h2>
      <p>{{ farewell.text }}</p>
      <p class="sign">— {{ sender }}</p>
      <p class="intro">{{ download.intro }}</p>
      <a class="btn" [href]="download.href" [attr.download]="download.fileName">
        ◈ {{ download.button }}
      </a>
    </section>
  `,
})
export class Download {
  protected readonly farewell = CONTENT.farewell;
  protected readonly download = CONTENT.download;
  protected readonly sender = CONTENT.sender;
}
