import { Routes } from '@angular/router';
import { Home } from '@features/home/home';
import { Learn } from '@features/learn/learn';
import { PunList } from '@features/pun-list/pun-list';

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
    {
        path: 'pun-list',
        component: PunList,
    },
];
