import { Component, input } from '@angular/core';

export type SectionHeadVariant = 'split' | 'centered' | 'compact';

@Component({
  selector: 'app-section-head',
  templateUrl: './section-head.html',
  styleUrl: './section-head.scss',
  host: {
    '[class]': '"section-head section-head--" + variant()',
  },
})
export class SectionHead {
  readonly eyebrow = input<string>();
  readonly title = input.required<string>();
  readonly summary = input<string>();
  readonly anchor = input<string>();
  readonly anchorTags = input<readonly string[]>();
  readonly titleId = input<string>();
  readonly variant = input<SectionHeadVariant>('split');
}
