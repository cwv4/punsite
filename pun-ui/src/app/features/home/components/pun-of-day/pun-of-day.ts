import { Component } from '@angular/core';
import { Card } from '@shared/components/cards/card/card';
import { Container } from '@shared/components/container/container';

@Component({
  selector: 'app-pun-of-day',
  imports: [Card, Container],
  templateUrl: './pun-of-day.html',
  styleUrl: './pun-of-day.css',
})
export class PunOfDay {}
