import { Component } from '@angular/core';
import { Hero } from '@shared/components/hero/hero';
import { Container } from '@shared/components/containers/container/container';
import { ContainerWide } from '@shared/components/containers/container-wide/container-wide';

@Component({
    selector: 'app-learn',
    imports: [Hero, Container, ContainerWide],
    templateUrl: './learn.html',
    styleUrl: './learn.css',
})
export class Learn {}
