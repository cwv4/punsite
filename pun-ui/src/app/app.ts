import { Component } from '@angular/core';
import { Header } from '@layout/header/header';
import { Footer } from '@layout/footer/footer';
import { Home } from '@features/home/home';
import { Learn } from '@features/learn/learn';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Header, Footer, Home, Learn],
  standalone: true,
})
export class App {}
