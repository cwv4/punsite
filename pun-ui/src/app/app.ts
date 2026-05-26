import { Component } from '@angular/core';
import { Header } from '@layout/header/header';
import { Footer } from '@layout/footer/footer';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-root',
    templateUrl: './app.html',
    styleUrl: './app.css',
    imports: [Header, Footer, RouterOutlet],
})
export class App {}
