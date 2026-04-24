import { Component } from '@angular/core';
import { Hero } from '@shared/components/hero/hero';
import { CardList } from '@shared/components/cards/card-list/card-list';
import { Container } from '@shared/components/container/container';

@Component({
  selector: 'app-learn',
  imports: [Hero, CardList, Container],
  templateUrl: './learn.html',
  styleUrl: './learn.css',
})
export class Learn {
  learningCards: string[] = [
    'According to Merriam-Webster, a pun is the (usually humorous) use of a word in such a way ' +
      'as to suggest two or more of its meanings or the meaning of another word similar in sound',
    'Fun fact: Another word for pun is paronomasia',
    'There are recorded instances of puns being used that are more than 4000 years old',
  ];
}
