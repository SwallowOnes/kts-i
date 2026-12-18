import { Component, DestroyRef, inject, input, output } from '@angular/core';
import { PRIVACY_SECTIONS, PRIVACY_TITLE } from '../../data/privacy.data';

@Component({
  selector: 'app-privacy-modal',
  templateUrl: './privacy-modal.html',
  styleUrl: './privacy-modal.scss',
  host: {
    '[class.open]': 'open()',
    '(document:keydown.escape)': 'onEscape()',
  },
})
export class PrivacyModal {
  readonly open = input(false);
  readonly closed = output<void>();

  readonly title = PRIVACY_TITLE;
  readonly sections = PRIVACY_SECTIONS;

  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.destroyRef.onDestroy(() => {
      document.documentElement.classList.remove('is-scroll-locked');
    });
  }

  onEscape() {
    if (this.open()) {
      this.close();
    }
  }

  close() {
    this.closed.emit();
  }
}
