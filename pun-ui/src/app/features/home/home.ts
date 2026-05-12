import { Component } from '@angular/core';
import { Hero } from '@shared/components/hero/hero';
import { Container } from '@shared/components/containers/container/container';

@Component({
    selector: 'app-home',
    imports: [Hero, Container],
    templateUrl: './home.html',
    styleUrl: './home.css',
})
export class Home {}
