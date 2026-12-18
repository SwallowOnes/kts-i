import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Hero } from './hero';

describe('Hero', () => {
  let component: Hero;
  let fixture: ComponentFixture<Hero>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Hero],
    }).compileComponents();

    fixture = TestBed.createComponent(Hero);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should navigate between slides and wrap at the ends', () => {
    component.showNextSlide();
    expect(component.currentSlide()).toBe(1);

    component.showPreviousSlide();
    expect(component.currentSlide()).toBe(0);

    component.showPreviousSlide();
    expect(component.currentSlide()).toBe(component.slides.length - 1);
  });

  it('should pause autoplay on pause and resume when leaving', () => {
    component.pause();
    expect(component.isPaused()).toBe(true);

    const pausedIndex = component.currentSlide();
    component.showNextSlide();
    expect(component.currentSlide()).toBe((pausedIndex + 1) % component.slides.length);

    component.resume();
    expect(component.isPaused()).toBe(false);
  });

  it('should jump to the requested slide', () => {
    component.setSlide(2);
    expect(component.currentSlide()).toBe(2);

    component.setSlide(2);
    expect(component.currentSlide()).toBe(2);

    component.setSlide(99);
    expect(component.currentSlide()).toBe(2);
  });
});
