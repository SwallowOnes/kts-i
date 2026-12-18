import { Component, signal } from '@angular/core';
import { NAV_ITEMS } from '../../data/nav.data';
import { FOOTER_POLICY, SITE_DATA } from '../../data/site.data';
import { PrivacyModal } from '../ui/privacy-modal';

@Component({
  selector: 'app-footer',
  imports: [PrivacyModal],
  templateUrl: './footer.html',
  styleUrl: './footer.scss',
})
export class Footer {
  readonly siteData = SITE_DATA;
  readonly navItems = NAV_ITEMS;
  readonly policy = FOOTER_POLICY;
  readonly year = new Date().getFullYear();

  readonly isPrivacyOpen = signal(false);

  openPrivacy() {
    this.isPrivacyOpen.set(true);
    document.documentElement.classList.add('is-scroll-locked');
  }

  closePrivacy() {
    this.isPrivacyOpen.set(false);
    document.documentElement.classList.remove('is-scroll-locked');
  }
}
