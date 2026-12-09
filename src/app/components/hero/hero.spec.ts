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
});
