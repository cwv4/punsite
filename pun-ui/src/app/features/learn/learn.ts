import { Component } from '@angular/core';
import { Hero } from '@shared/components/hero/hero';
import { Container } from '@shared/components/container/container';

@Component({
  selector: 'app-learn',
  imports: [Hero, Container],
  templateUrl: './learn.html',
  styleUrl: './learn.css',
})
export class Learn {}
