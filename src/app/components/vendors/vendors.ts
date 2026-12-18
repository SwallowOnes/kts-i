import {
  ChangeDetectorRef,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  signal,
  ViewChild,
} from '@angular/core';
import { BRAND_FILTERS, BRANDS, BrandFilter } from '../../data/vendors.data';
import { SectionHead } from '../ui/section-head';
import { VendorsGrid } from './vendors-grid';

const DETAILS_TRANSITION_MS = 320;
const FILTER_TRANSITION_MS = 240;
const FILTER_FADE_MS = 140;

@Component({
  selector: 'app-vendors',
  imports: [SectionHead, VendorsGrid],
  templateUrl: './vendors.html',
  styleUrl: './vendors.scss',
})
export class Vendors {
  readonly filters = BRAND_FILTERS;
  readonly activeFilter = signal<BrandFilter>('all');
  readonly displayedFilter = signal<BrandFilter>('all');
  readonly filterChanging = signal(false);
  readonly filterFading = signal(false);
  readonly filterListHeight = signal<number | null>(null);
  readonly expandedBrandId = signal<string | null>(null);
  readonly selectedBrandId = signal<string | null>(null);
  readonly displayedBrandId = signal<string | null>(null);
  readonly detailsClosing = signal(false);
  readonly visibleBrands = computed(() => {
    const filter = this.displayedFilter();

    if (filter === 'all') {
      return BRANDS;
    }

    if (filter === 'registry') {
      return BRANDS.filter((brand) => brand.isRussianRegistry);
    }

    return BRANDS.filter((brand) => brand.kind === filter);
  });
  @ViewChild('vendorList') private vendorList?: ElementRef<HTMLElement>;
  private readonly destroyRef = inject(DestroyRef);
  private readonly changeDetectorRef = inject(ChangeDetectorRef);
  private readonly reducedMotionQuery =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(prefers-reduced-motion: reduce)')
      : null;
  private readonly compactLayoutQuery =
    typeof window !== 'undefined' && typeof window.matchMedia === 'function'
      ? window.matchMedia('(hover: none), (max-width: 520px)')
      : null;
  private detailsTransitionTimer: ReturnType<typeof setTimeout> | null = null;
  private filterTransitionTimer: ReturnType<typeof setTimeout> | null = null;
  private filterTransitionPhase: 'fading-out' | 'resizing' | null = null;
  private pendingDetailsBrandId: string | null = null;
  private pendingFilter: BrandFilter | null = null;

  readonly isCompactLayout = signal(this.compactLayoutQuery?.matches ?? false);

  constructor() {
    if (this.compactLayoutQuery) {
      const onCompactLayoutChange = () =>
        this.isCompactLayout.set(this.compactLayoutQuery?.matches ?? false);
      this.compactLayoutQuery.addEventListener('change', onCompactLayoutChange);
      this.destroyRef.onDestroy(() => {
        this.compactLayoutQuery?.removeEventListener('change', onCompactLayoutChange);
      });
    }

    this.destroyRef.onDestroy(() => {
      this.clearDetailsTransition();
      this.clearFilterTransition();
    });
  }

  setFilter(filter: BrandFilter) {
    if (this.activeFilter() === filter) {
      return;
    }

    this.activeFilter.set(filter);

    if (this.filterTransitionTimer !== null) {
      if (this.filterTransitionPhase === 'fading-out') {
        this.pendingFilter = filter;

        if (filter === this.displayedFilter()) {
          this.cancelFilterTransition();
        }
      } else if (filter === this.displayedFilter()) {
        this.pendingFilter = null;
      } else {
        this.pendingFilter = filter;
        this.restartFilterFadeOut();
      }

      return;
    }

    this.clearDetailsTransition();
    this.expandedBrandId.set(null);
    this.selectedBrandId.set(null);
    this.displayedBrandId.set(null);
    this.detailsClosing.set(false);

    if (filter === this.displayedFilter()) {
      return;
    }

    this.pendingFilter = filter;
    this.startFilterTransition();
  }

  openDescription(brandId: string) {
    this.expandedBrandId.update((currentId) => (currentId === brandId ? null : brandId));
  }

  hoverDescription(brandId: string) {
    if (this.expandedBrandId() !== brandId) {
      this.expandedBrandId.set(null);
    }
  }

  selectMobileBrand(brandId: string) {
    const nextBrandId = this.selectedBrandId() === brandId ? null : brandId;
    const displayedBrandId = this.displayedBrandId();
    this.selectedBrandId.set(nextBrandId);

    if (this.detailsTransitionTimer !== null) {
      if (nextBrandId === displayedBrandId) {
        this.clearDetailsTransition();
        this.detailsClosing.set(false);
      } else {
        this.pendingDetailsBrandId = nextBrandId;
      }
      return;
    }

    if (displayedBrandId === null) {
      this.displayedBrandId.set(nextBrandId);
      return;
    }

    if (nextBrandId === displayedBrandId) {
      this.detailsClosing.set(false);
      return;
    }

    this.pendingDetailsBrandId = nextBrandId;
    this.detailsClosing.set(true);
    this.detailsTransitionTimer = setTimeout(() => {
      this.displayedBrandId.set(this.pendingDetailsBrandId);
      this.pendingDetailsBrandId = null;
      this.detailsClosing.set(false);
      this.detailsTransitionTimer = null;
    }, this.getDetailsTransitionDuration());
  }

  private getDetailsTransitionDuration() {
    return this.prefersReducedMotion() ? 0 : DETAILS_TRANSITION_MS;
  }

  private prefersReducedMotion() {
    return this.reducedMotionQuery?.matches ?? false;
  }

  private startFilterTransition() {
    const list = this.vendorList?.nativeElement;

    if (!list || this.prefersReducedMotion()) {
      this.finishFilterTransitionImmediately();
      return;
    }

    this.filterListHeight.set(list.getBoundingClientRect().height);
    this.filterChanging.set(true);
    this.filterFading.set(true);
    this.filterTransitionPhase = 'fading-out';
    this.filterTransitionTimer = setTimeout(() => this.swapFilterContent(), FILTER_FADE_MS);
  }

  private restartFilterFadeOut() {
    const list = this.vendorList?.nativeElement;

    if (this.filterTransitionTimer !== null) {
      clearTimeout(this.filterTransitionTimer);
    }

    if (list) {
      this.filterListHeight.set(list.getBoundingClientRect().height);
    }

    this.filterChanging.set(true);
    this.filterFading.set(true);
    this.filterTransitionPhase = 'fading-out';
    this.filterTransitionTimer = setTimeout(() => this.swapFilterContent(), FILTER_FADE_MS);
  }

  private swapFilterContent() {
    this.filterTransitionTimer = null;

    if (this.pendingFilter !== null) {
      this.displayedFilter.set(this.pendingFilter);
    }
    this.pendingFilter = null;
    this.changeDetectorRef.detectChanges();

    const content =
      this.vendorList?.nativeElement.querySelector<HTMLElement>('.vendors__list-content');
    if (!content) {
      this.finishFilterTransitionImmediately();
      return;
    }

    this.filterTransitionPhase = 'resizing';
    this.filterFading.set(false);
    this.filterListHeight.set(content.getBoundingClientRect().height);
    this.filterTransitionTimer = setTimeout(
      () => this.finishFilterTransition(),
      FILTER_TRANSITION_MS,
    );
  }

  private finishFilterTransition() {
    this.filterListHeight.set(null);
    this.pendingFilter = null;
    this.filterTransitionTimer = null;
    this.filterChanging.set(false);
    this.filterFading.set(false);
    this.filterTransitionPhase = null;
  }

  private finishFilterTransitionImmediately() {
    if (this.pendingFilter !== null) {
      this.displayedFilter.set(this.pendingFilter);
    }

    this.filterListHeight.set(null);
    this.pendingFilter = null;
    this.filterTransitionTimer = null;
    this.filterChanging.set(false);
    this.filterFading.set(false);
    this.filterTransitionPhase = null;
  }

  private cancelFilterTransition() {
    this.clearFilterTransition();
    this.filterListHeight.set(null);
    this.filterChanging.set(false);
    this.filterFading.set(false);
    this.filterTransitionPhase = null;
  }

  private clearDetailsTransition() {
    if (this.detailsTransitionTimer !== null) {
      clearTimeout(this.detailsTransitionTimer);
    }

    this.detailsTransitionTimer = null;
    this.pendingDetailsBrandId = null;
  }

  private clearFilterTransition() {
    if (this.filterTransitionTimer !== null) {
      clearTimeout(this.filterTransitionTimer);
    }

    this.filterTransitionTimer = null;
    this.pendingFilter = null;
  }
}
