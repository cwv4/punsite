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

            expect(result[0].id).toBe('a');
            expect(result[0].label).toBe('A');
            expect(result[0].route).toBe('/a');
            expect(result[1]).toBeUndefined();
        });

        it('should filter for mobile-header', () => {
            const result = service.navForPlacement('mobile-header');

            expect(result[0].id).toBe('b');
            expect(result[0].label).toBe('B');
            expect(result[0].route).toBe('/b');
            expect(result[1]).toBeUndefined();
        });

        it('should filter for footer', () => {
            const result = service.navForPlacement('footer');

            expect(result[0].id).toBe('c');
            expect(result[0].label).toBe('C');
            expect(result[0].route).toBe('/c');
            expect(result[1]).toBeUndefined();
        });
    });
});
