import { TestBed } from '@angular/core/testing';
import { NavigationService } from './navigation-service';
import { NavItem } from './navigation.model';
import { NAV_ITEMS_TOKEN } from './navigation.config';

describe('NavigationService', () => {
    let service: NavigationService;

    const mockItems: NavItem[] = [
        { id: 'a', label: 'A', route: '/a', placements: ['desktop-header'] },
        { id: 'b', label: 'B', route: '/b', placements: ['mobile-header'] },
        { id: 'c', label: 'C', route: '/c', placements: ['footer'] },
    ];

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [{ provide: NAV_ITEMS_TOKEN, useValue: mockItems }],
        });
        service = TestBed.inject(NavigationService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    describe('navForPlacement', () => {
        it('should return non-null', () => {
            const result = service.navForPlacement('desktop-header');

            expect(result).toBeDefined();
            expect(result).not.toBeNull();
        });

        it('should filter for desktop-header', () => {
            const result = service.navForPlacement('desktop-header');

            const firstNavItem = result[0];

            expect(firstNavItem.id).toBe('a');
            expect(firstNavItem.label).toBe('A');
            expect(firstNavItem.route).toBe('/a');
            expect(result[1]).toBeUndefined();
        });

        it('should filter for mobile-header', () => {
            const result = service.navForPlacement('mobile-header');

            const firstNavItem = result[0];

            expect(firstNavItem.id).toBe('b');
            expect(firstNavItem.label).toBe('B');
            expect(firstNavItem.route).toBe('/b');
            expect(result[1]).toBeUndefined();
        });

        it('should filter for footer', () => {
            const result = service.navForPlacement('footer');

            const firstNavItem = result[0];

            expect(firstNavItem.id).toBe('c');
            expect(firstNavItem.label).toBe('C');
            expect(firstNavItem.route).toBe('/c');
            expect(result[1]).toBeUndefined();
        });
    });
});
