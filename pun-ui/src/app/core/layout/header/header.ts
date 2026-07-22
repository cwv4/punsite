import { Component, signal } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
    selector: 'app-header',
    imports: [NgOptimizedImage, RouterLink],
    templateUrl: './header.html',
    styleUrl: './header.css',
})
export class Header {
    protected isMobileMenuOpen = signal<boolean>(false);

    openMobileMenu(): void {
        this.isMobileMenuOpen.set(true);
    }

    closeMobileMenu(): void {
        this.isMobileMenuOpen.set(false);
    }
}
