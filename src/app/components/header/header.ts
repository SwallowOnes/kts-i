import { Component, HostListener, signal } from '@angular/core';
import { NAV_ITEMS, NavItem } from '../../data/nav.data';
import { SITE_DATA } from '../../data/site.data';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {
  readonly navItems: readonly NavItem[] = NAV_ITEMS;
  readonly siteData = SITE_DATA;

  isScrolled = signal(false);
  isMobileMenuOpen = signal(false);

  @HostListener('window:scroll', [])
  onWindowScroll() {
    this.isScrolled.set(window.scrollY > 50);
  }

  toggleMobileMenu() {
    this.isMobileMenuOpen.update((v) => !v);
  }

  @HostListener('document:keydown.escape')
  closeMobileMenu() {
    this.isMobileMenuOpen.set(false);
  }
}
