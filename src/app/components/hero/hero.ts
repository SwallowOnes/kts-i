import { AfterViewInit, Component, OnDestroy, signal } from '@angular/core';
import { HERO_SLIDES } from '../../data/hero.data';

@Component({
  selector: 'app-hero',
  imports: [],
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
})
export class Hero implements AfterViewInit, OnDestroy {
  readonly slides = HERO_SLIDES;
  readonly autoplayDuration = 5000;

  currentSlide = signal(0);

  private timeoutId: ReturnType<typeof setTimeout> | undefined;

  ngAfterViewInit() {
    this.startAutoPlay();
  }

  ngOnDestroy() {
    this.clearAutoPlay();
  }

  setSlide(index: number) {
    if (index < 0 || index >= this.slides.length || index === this.currentSlide()) {
      return;
    }

    this.currentSlide.set(index);
    this.resetAutoPlay();
  }

  showPreviousSlide() {
    this.setSlide((this.currentSlide() - 1 + this.slides.length) % this.slides.length);
  }

  showNextSlide() {
    this.setSlide((this.currentSlide() + 1) % this.slides.length);
  }

  private startAutoPlay() {
    if (this.timeoutId !== undefined) {
      return;
    }

    this.timeoutId = setTimeout(() => {
      this.timeoutId = undefined;
      this.currentSlide.update((i) => (i + 1) % this.slides.length);
      this.startAutoPlay();
    }, this.autoplayDuration);
  }

  private resetAutoPlay() {
    this.clearAutoPlay();
    this.startAutoPlay();
  }

  private clearAutoPlay() {
    if (this.timeoutId !== undefined) {
      clearTimeout(this.timeoutId);
      this.timeoutId = undefined;
    }
  }
}
