import { ComponentFixture, TestBed } from '@angular/core/testing';
import { About } from './about';

describe('About', () => {
  let fixture: ComponentFixture<About>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [About],
    }).compileComponents();

    fixture = TestBed.createComponent(About);
    await fixture.whenStable();
  });

  it('should render the confirmed procurement formats and company role', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelector('#about-title')?.textContent).toContain(
      'КТС Интеграция работает с 2000 года',
    );
    expect(element.querySelectorAll('.about-card--formats li')).toHaveLength(4);
    expect(element.textContent).toContain('44-ФЗ');
    expect(element.textContent).toContain('223-ФЗ');
    expect(element.textContent).toContain('Коммерческие закупки');
    expect(element.textContent).toContain('Прямые договоры');
    expect(element.textContent).toContain('оборудование по техническому заданию');
    expect(element.textContent).toContain('техническое решение или спецификацию');
    expect(element.textContent).toContain('закупочную документацию и заявку');
    expect(element.textContent).toContain('Работаем с учреждениями и предприятиями');
    expect(element.textContent).toContain('Госучреждения');
    expect(element.textContent).toContain('Образование');
    expect(element.textContent).toContain('Медицина');
    expect(element.textContent).toContain('Промышленность');
  });
});
