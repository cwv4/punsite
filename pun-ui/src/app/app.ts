import { Component } from '@angular/core';
import { Header } from '@layout/header/header';
import { Home } from '@features/home/home';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Header, Home],
  standalone: true,
})
export class App {}
