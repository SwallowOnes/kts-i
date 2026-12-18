import { Component } from '@angular/core';
import {
  DIRECTIONS,
  DIRECTIONS_INTRO,
  PROCESS_STEPS,
  PROCESS_TITLE,
} from '../../data/directions.data';
import { DirectionIconComponent } from '../ui/direction-icon';
import { SectionHead } from '../ui/section-head';

@Component({
  selector: 'app-directions',
  imports: [DirectionIconComponent, SectionHead],
  templateUrl: './directions.html',
  styleUrl: './directions.scss',
})
export class Directions {
  readonly intro = DIRECTIONS_INTRO;
  readonly directions = DIRECTIONS;
  readonly processTitle = PROCESS_TITLE;
  readonly processSteps = PROCESS_STEPS;
}
