import { Component, input } from '@angular/core';
import { Container } from '@shared/components/container/container';

@Component({
  selector: 'app-hero',
  imports: [Container],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class Hero {
  heading = input<string>('Punsite');
  subheading = input<string>('');
}
