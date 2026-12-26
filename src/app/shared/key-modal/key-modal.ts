import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { DomSanitizer, SafeUrl } from '@angular/platform-browser';
import { CONTENT } from '../../core/content';
import { openVault } from '../../core/vault';
import { DarkLord } from '../dark-lord/dark-lord';

@Component({
  imports: [DarkLord],
  selector: 'app-key-modal',
  styleUrl: './key-modal.scss',
  template: `
    <dialog #dialog aria-labelledby="key-prompt">
      <button type="button" class="close" (click)="dialog.close()" [attr.aria-label]="text.close">
        ✕
      </button>
      <app-dark-lord />

      @if (fileUrl(); as url) {
        <p id="key-prompt">{{ text.granted }}</p>
        <a class="btn" [href]="url" [attr.download]="download.fileName">◈ {{ download.save }}</a>
      } @else {
        <form (submit)="submit($event, key.value)">
          <label id="key-prompt" for="key">{{ text.prompt }}</label>
          <input #key id="key" autocomplete="off" autocapitalize="none" spellcheck="false" />
          <button type="submit" class="btn" [disabled]="busy()">{{ text.submit }}</button>
        </form>
      }
      <p class="error" role="alert">{{ error() }}</p>
    </dialog>
  `,
})
export class KeyModal {
  readonly fileUrl = input<SafeUrl | null>(null);
  readonly unlocked = output<SafeUrl>();

  protected readonly text = CONTENT.modal;
  protected readonly download = CONTENT.download;
  protected readonly busy = signal(false);
  protected readonly error = signal('');

  private readonly dialog = viewChild.required<ElementRef<HTMLDialogElement>>('dialog');
  private readonly sanitizer = inject(DomSanitizer);
  private objectUrl = '';

  constructor() {
    inject(DestroyRef).onDestroy(() => URL.revokeObjectURL(this.objectUrl));
  }

  show(): void {
    this.error.set('');
    this.dialog().nativeElement.showModal();
  }

  protected async submit(event: Event, password: string): Promise<void> {
    event.preventDefault();
    this.busy.set(true);
    this.error.set('');
    try {
      const response = await fetch(this.download.href);
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const pdf = await openVault(await response.arrayBuffer(), password);
      this.objectUrl = URL.createObjectURL(new Blob([pdf], { type: 'application/pdf' }));
      // La URL la genera la propia página a partir del archivo descifrado.
      this.unlocked.emit(this.sanitizer.bypassSecurityTrustUrl(this.objectUrl));
    } catch (e) {
      // AES-GCM lanza OperationError cuando la clave no corresponde.
      const wrongKey = (e as Error).name === 'OperationError';
      this.error.set(wrongKey ? this.text.wrong : this.text.failed);
    } finally {
      this.busy.set(false);
    }
  }
}
