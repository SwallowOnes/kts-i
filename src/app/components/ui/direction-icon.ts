import { Component, input } from '@angular/core';
import { DirectionIcon } from '../../data/directions.data';

@Component({
  selector: 'app-direction-icon',
  template: `
    <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
      @switch (icon()) {
        @case ('workplace') {
          <rect x="4.5" y="6.5" width="31" height="21" rx="2.5"></rect>
          <path d="M15 34h10M20 28v6M12 12h16M12 17h9"></path>
        }
        @case ('server') {
          <rect x="7" y="4.5" width="26" height="31" rx="2.5"></rect>
          <path d="M12 11h16M12 17h16M12 23h16M12 29h7M27 29h1"></path>
        }
        @case ('security') {
          <path d="M20 4.5 33 9v9.5c0 8.2-5.3 14-13 17-7.7-3-13-8.8-13-17V9l13-4.5Z"></path>
          <path d="m14 20 4 4 8-8"></path>
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: block;
      flex: 0 0 auto;
    }

    svg {
      width: 40px;
      height: 40px;
      stroke: var(--primary);
      stroke-linecap: round;
      stroke-linejoin: round;
      stroke-width: 1.6;
    }
  `,
})
export class DirectionIconComponent {
  readonly icon = input.required<DirectionIcon>();
}
