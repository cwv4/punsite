import { Component } from '@angular/core';
import { Hero } from '../../shared/components/hero/hero';

@Component({
  selector: 'app-learn',
  imports: [Hero],
  templateUrl: './learn.html',
  styleUrl: './learn.css',
})
export class Learn {}
