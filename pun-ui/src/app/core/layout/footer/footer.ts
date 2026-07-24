import { Component, inject } from '@angular/core';
import { NgOptimizedImage } from '@angular/common';
import { RouterLink } from '@angular/router';
import { NavigationService } from '@core/navigation/navigation-service';

@Component({
    selector: 'app-footer',
    imports: [NgOptimizedImage, RouterLink],
    templateUrl: './footer.html',
    styleUrl: './footer.css',
})
export class Footer {
    private readonly nav = inject(NavigationService);

    readonly navItems = this.nav.navForPlacement('footer');
}
