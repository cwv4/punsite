import { Component, inject, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavigationService } from '../../navigation/navigation-service';

@Component({
    selector: 'app-header',
    imports: [NgOptimizedImage, RouterLink],
    templateUrl: './header.html',
    styleUrl: './header.css',
})
export class Header {
    private readonly nav = inject(NavigationService);

    readonly desktopNavItems = this.nav.navForPlacement('desktop-header');
    readonly mobileNavItems = this.nav.navForPlacement('mobile-header');

    protected isMobileMenuOpen = signal<boolean>(false);

    openMobileMenu(): void {
        this.isMobileMenuOpen.set(true);
    }

    closeMobileMenu(): void {
        this.isMobileMenuOpen.set(false);
    }
}
