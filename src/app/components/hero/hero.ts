import { Component, DestroyRef, inject, signal } from '@angular/core';
import { HERO_CONTENT, HERO_POSITIONING, HERO_SLIDES } from '../../data/hero.data';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.html',
  styleUrl: './hero.scss',
  host: {
    '(window:keydown.arrowleft)': 'showPreviousSlide()',
    '(window:keydown.arrowright)': 'showNextSlide()',
  },
})
export class Hero {
  readonly content = HERO_CONTENT;
  readonly positioning = HERO_POSITIONING;
  readonly slides = HERO_SLIDES;
  readonly autoplayDuration = 5000;

  readonly currentSlide = signal(0);
  readonly isPaused = signal(false);

  private timeoutId: ReturnType<typeof setTimeout> | undefined;
  private readonly prefersReducedMotion =
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  constructor() {
    inject(DestroyRef).onDestroy(() => this.clearAutoPlay());
    if (!this.prefersReducedMotion) {
      this.startAutoPlay();
    }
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

  pause() {
    this.isPaused.set(true);
    this.clearAutoPlay();
  }

  resume() {
    if (!this.isPaused()) {
      return;
    }
    this.isPaused.set(false);
    this.resetAutoPlay();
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
    if (!this.isPaused() && !this.prefersReducedMotion) {
      this.startAutoPlay();
    }
  }

  private clearAutoPlay() {
    if (this.timeoutId !== undefined) {
      clearTimeout(this.timeoutId);
      this.timeoutId = undefined;
    }
  }
}
