import { Component, DestroyRef, inject, signal } from '@angular/core';
import { NAV_ITEMS, NavItem } from '../../data/nav.data';
import { SITE_DATA } from '../../data/site.data';

@Component({
  selector: 'app-header',
  templateUrl: './header.html',
  styleUrl: './header.scss',
  host: {
    '(document:keydown.escape)': 'closeMobileMenu()',
  },
})
export class Header {
  readonly navItems: readonly NavItem[] = NAV_ITEMS;
  readonly siteData = SITE_DATA;

  readonly isScrolled = signal(false);
  readonly isMobileMenuOpen = signal(false);

  private readonly onScroll = () => {
    this.isScrolled.set(window.scrollY > 50);
  };

  constructor() {
    window.addEventListener('scroll', this.onScroll, { passive: true });
    this.onScroll();

    inject(DestroyRef).onDestroy(() => {
      window.removeEventListener('scroll', this.onScroll);
      this.lockScroll(false);
    });
  }

  toggleMobileMenu() {
    const next = !this.isMobileMenuOpen();
    this.isMobileMenuOpen.set(next);
    this.lockScroll(next);
  }

  closeMobileMenu() {
    if (!this.isMobileMenuOpen()) {
      return;
    }
    this.isMobileMenuOpen.set(false);
    this.lockScroll(false);
  }

  private lockScroll(lock: boolean) {
    document.documentElement.classList.toggle('is-scroll-locked', lock);
  }
}
