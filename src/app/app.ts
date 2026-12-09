import { Component } from '@angular/core';
import { Directions } from './components/directions/directions';
import { Header } from './components/header/header';
import { Hero } from './components/hero/hero';

@Component({
  selector: 'app-root',
  imports: [Header, Hero, Directions],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {}
