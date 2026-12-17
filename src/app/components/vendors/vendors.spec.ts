import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BRANDS } from '../../data/vendors.data';
import { Vendors } from './vendors';

describe('Vendors', () => {
  let component: Vendors;
  let fixture: ComponentFixture<Vendors>;

  const getRenderedBrandNames = () =>
    Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>(
        '.vendor-card__trigger .vendor-card__wordmark',
      ),
    ).map((wordmark) => wordmark.textContent?.trim());
  const waitForFilterTransition = () => new Promise<void>((resolve) => setTimeout(resolve, 400));

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vendors],
    }).compileComponents();

    fixture = TestBed.createComponent(Vendors);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should animate filtering vendors by equipment category', async () => {
    expect(fixture.nativeElement.querySelectorAll('.vendor-card')).toHaveLength(BRANDS.length);
    expect(fixture.nativeElement.querySelectorAll('.vendor-card__mobile-summary')).toHaveLength(
      BRANDS.length,
    );
    const expectedHardwareNames = BRANDS.filter((brand) => brand.kind === 'hardware').map(
      (brand) => brand.name,
    );

    component.setFilter('hardware');
    fixture.detectChanges();

    expect(component.activeFilter()).toBe('hardware');
    expect(component.filterChanging()).toBe(true);
    expect(component.filterFading()).toBe(true);
    expect(getRenderedBrandNames()).toEqual(BRANDS.map((brand) => brand.name));

    await waitForFilterTransition();
    fixture.detectChanges();

    expect(component.filterChanging()).toBe(false);
    expect(getRenderedBrandNames()).toEqual(expectedHardwareNames);
  });

  it('should filter vendors registered in Russian registries after the transition', async () => {
    const expectedRegistryNames = BRANDS.filter((brand) => brand.isRussianRegistry).map(
      (brand) => brand.name,
    );

    component.setFilter('registry');
    fixture.detectChanges();

    await waitForFilterTransition();
    fixture.detectChanges();

    expect(getRenderedBrandNames()).toEqual(expectedRegistryNames);
  });

  it('should honor the latest filter when another is selected during resizing', async () => {
    component.setFilter('hardware');
    fixture.detectChanges();

    await new Promise<void>((resolve) => setTimeout(resolve, 160));
    fixture.detectChanges();

    expect(component.displayedFilter()).toBe('hardware');
    expect(component.filterChanging()).toBe(true);

    component.setFilter('software');
    fixture.detectChanges();

    await waitForFilterTransition();
    fixture.detectChanges();

    expect(component.displayedFilter()).toBe('software');
    expect(getRenderedBrandNames()).toEqual(
      BRANDS.filter((brand) => brand.kind === 'software').map((brand) => brand.name),
    );
  });

  it('should animate the mobile detail panel when opening, switching, and closing', async () => {
    const [firstBrand, secondBrand] = BRANDS;
    if (!firstBrand || !secondBrand) {
      throw new Error('The mobile detail transition test requires at least two brands.');
    }

    const buttons = fixture.nativeElement.querySelectorAll('.vendor-card__mobile-trigger');

    buttons[0].click();
    fixture.detectChanges();

    expect(buttons[0].getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelectorAll('.vendor-details.is-open')).toHaveLength(1);

    buttons[1].click();
    fixture.detectChanges();

    expect(buttons[0].getAttribute('aria-expanded')).toBe('false');
    expect(buttons[1].getAttribute('aria-expanded')).toBe('true');
    expect(fixture.nativeElement.querySelectorAll('.vendor-details.is-closing')).toHaveLength(1);
    expect(component.displayedBrandId()).toBe(firstBrand.id);

    await new Promise<void>((resolve) => setTimeout(resolve, 350));
    fixture.detectChanges();

    expect(component.displayedBrandId()).toBe(secondBrand.id);
    expect(fixture.nativeElement.querySelectorAll('.vendor-details.is-open')).toHaveLength(1);

    buttons[1].click();
    fixture.detectChanges();

    expect(fixture.nativeElement.querySelectorAll('.vendor-details.is-closing')).toHaveLength(1);
    await new Promise<void>((resolve) => setTimeout(resolve, 350));
    fixture.detectChanges();

    expect(component.displayedBrandId()).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.vendor-details.is-open')).toHaveLength(0);
  });

  it('should pin one desktop description at a time and allow it to unpin', () => {
    const buttons = fixture.nativeElement.querySelectorAll('.vendor-card__trigger');

    buttons[0].click();
    fixture.detectChanges();

    expect(component.expandedBrandId()).not.toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.vendor-card.expanded')).toHaveLength(1);

    buttons[1].click();
    fixture.detectChanges();

    expect(component.expandedBrandId()).not.toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.vendor-card.expanded')).toHaveLength(1);

    buttons[1].click();
    fixture.detectChanges();

    expect(component.expandedBrandId()).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.vendor-card.expanded')).toHaveLength(0);
  });

  it('should unpin a desktop description when hovering a different card', () => {
    const buttons = fixture.nativeElement.querySelectorAll('.vendor-card__trigger');

    if (buttons.length < 2) {
      throw new Error('The desktop description hover test requires at least two brands.');
    }

    buttons[0].click();
    fixture.detectChanges();

    buttons[1].dispatchEvent(new MouseEvent('mouseenter'));
    fixture.detectChanges();

    expect(component.expandedBrandId()).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('.vendor-card.expanded')).toHaveLength(0);
    expect(buttons[0].getAttribute('aria-expanded')).toBe('false');
  });
});
