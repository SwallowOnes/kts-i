import { Component } from '@angular/core';
import { About } from './components/about/about';
import { Contacts } from './components/contacts/contacts';
import { Directions } from './components/directions/directions';
import { Footer } from './components/footer/footer';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';
import { Vendors } from './components/vendors/vendors';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Directions, Vendors, About, Contacts, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
