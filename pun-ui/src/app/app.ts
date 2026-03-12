import { Component, signal } from '@angular/core';
import { Header } from '@layout/header/header';
import { Home } from '@features/home/home';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
  imports: [Header, Home],
})
export class App {
  protected readonly title = signal('pun-ui');
}
