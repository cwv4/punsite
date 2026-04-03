import { Component, input } from '@angular/core';
import { Card } from '@shared/components/cards/card/card';

@Component({
  selector: 'app-card-list',
  imports: [Card],
  templateUrl: './card-list.html',
  styleUrl: './card-list.css',
})
export class CardList {
  cardTextList = input<string[]>([]);

  getCardTextList() {
    return this.cardTextList().slice(0, 3);
  }
}
