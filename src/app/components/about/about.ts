import { Component } from '@angular/core';
import { ABOUT_INFO } from '../../data/about.data';

@Component({
  selector: 'app-about',
  imports: [],
  templateUrl: './about.html',
  styleUrl: './about.scss',
})
export class About {
  readonly info = ABOUT_INFO;

  get eyebrowText(): string {
    return this.info.eyebrow.replace(/^—\s*/, '');
  }
}
