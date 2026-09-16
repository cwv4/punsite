import { NavItem } from './navigation.model';
import { InjectionToken } from '@angular/core';

export const NAV_ITEMS_TOKEN = new InjectionToken<readonly NavItem[]>('NAV_ITEMS', {
    factory: (): NavItem[] => [],
});

export const NAV_ITEMS: readonly NavItem[] = [
    {
        id: 'home',
        label: 'Home',
        route: '/home',
        placements: ['desktop-header', 'mobile-header', 'footer'],
    },
    {
        id: 'learn',
        label: 'Learn',
        route: '/learn',
        placements: ['desktop-header', 'mobile-header', 'footer'],
    },
    {
        id: 'pun-list',
        label: 'List of Puns',
        route: '/pun-list',
        placements: ['desktop-header', 'mobile-header', 'footer'],
    },
];
