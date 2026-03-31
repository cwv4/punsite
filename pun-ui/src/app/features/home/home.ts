import { Component } from '@angular/core';
import { Hero } from '@features/home/components/hero/hero';
import { PunOfDay } from '@features/home/components/pun-of-day/pun-of-day';

@Component({
  selector: 'app-home',
  imports: [Hero, PunOfDay],
  templateUrl: './home.html',
  styleUrl: './home.css',
  standalone: true,
})
export class Home {}
