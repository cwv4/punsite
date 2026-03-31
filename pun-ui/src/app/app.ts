import { Component } from '@angular/core';
import { Header } from '@layout/header/header';
import { Home } from '@features/home/home';
import { Footer } from '@layout/footer/footer';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Header, Home, Footer],
  standalone: true,
})
export class App {}
