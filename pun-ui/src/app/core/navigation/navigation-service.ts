import { inject, Injectable } from '@angular/core';
import { NAV_ITEMS_TOKEN } from './navigation.config';
import { NavPlacement } from './navigation.model';

@Injectable({
    providedIn: 'root',
})
export class NavigationService {
    private readonly navItems = inject(NAV_ITEMS_TOKEN);

    navForPlacement(placement: NavPlacement) {
        return this.navItems.filter((item) => item.placements.includes(placement));
    }
}
