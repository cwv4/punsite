import { Routes } from '@angular/router';
import { Home } from '@features/home/home';
import { Learn } from '@features/learn/learn';

export const routes: Routes = [
    {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
    },
    {
        path: 'home',
        component: Home,
    },
    {
        path: 'learn',
        component: Learn,
    },
];
