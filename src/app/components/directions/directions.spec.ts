import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Directions } from './directions';

describe('Directions', () => {
  let fixture: ComponentFixture<Directions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Directions],
    }).compileComponents();

    fixture = TestBed.createComponent(Directions);
    await fixture.whenStable();
  });

  it('should render the three service areas and delivery cycle', () => {
    const element = fixture.nativeElement as HTMLElement;

    expect(element.querySelectorAll('.direction-card')).toHaveLength(3);
    expect(element.textContent).toContain('Компьютеры и рабочие места');
    expect(element.textContent).toContain('Серверы и инфраструктура');
    expect(element.textContent).toContain('Российское ПО и защита');
    expect(element.textContent).toContain('Проектирование');
    expect(element.querySelectorAll('.directions__process-description')).toHaveLength(4);
    expect(element.textContent).toContain('Подбираем оборудование под задачи организации');
    expect(element.textContent).toContain(
      'Поставляем выбранное оборудование и программные решения',
    );
  });
});
