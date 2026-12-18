import { Component } from '@angular/core';
import {
  CONTACT_ACTIONS,
  CONTACT_ITEMS,
  CONTACTS_INTRO,
  SITE_DATA,
} from '../../data/site.data';
import { SectionHead } from '../ui/section-head';

@Component({
  selector: 'app-contacts',
  imports: [SectionHead],
  templateUrl: './contacts.html',
  styleUrl: './contacts.scss',
})
export class Contacts {
  readonly intro = CONTACTS_INTRO;
  readonly items = CONTACT_ITEMS;
  readonly siteData = SITE_DATA;
  readonly actions = CONTACT_ACTIONS;
}
