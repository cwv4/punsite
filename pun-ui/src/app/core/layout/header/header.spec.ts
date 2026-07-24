import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Header } from './header';
import { provideRouter } from '@angular/router';
import { NavigationService } from '../../navigation/navigation-service';
import { NavItem, NavPlacement } from '../../navigation/navigation.model';

describe('Header', () => {
    let component: Header;
    let fixture: ComponentFixture<Header>;
    let nativeElement: HTMLElement;

    const mockNavService = {
        navForPlacement: vi.fn(),
    };

    mockNavService.navForPlacement.mockImplementation((placement: NavPlacement): NavItem[] => {
        if (placement === 'desktop-header') {
            return [
                { id: 'a', label: 'A', route: '/a', placements: ['desktop-header'] },
                { id: 'b', label: 'B', route: '/b', placements: ['desktop-header'] },
            ];
        } else if (placement === 'mobile-header') {
            return [
                { id: 'c', label: 'C', route: '/c', placements: ['mobile-header'] },
                { id: 'd', label: 'D', route: '/d', placements: ['mobile-header'] },
            ];
        } else {
            return [];
        }
    });

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Header],
            providers: [
                provideRouter([]),
                { provide: NavigationService, useValue: mockNavService },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(Header);
        fixture.detectChanges();

        component = fixture.componentInstance;
        nativeElement = fixture.nativeElement;
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    describe('desktop menu', () => {
        it('should have nav data', () => {
            expect(component.desktopNavItems.length).toBe(2);

            const firstNavItem = component.desktopNavItems[0];
            const secondNavItem = component.desktopNavItems[1];

            expect(firstNavItem.id).toBe('a');
            expect(firstNavItem.label).toBe('A');
            expect(firstNavItem.route).toBe('/a');

            expect(secondNavItem.id).toBe('b');
            expect(secondNavItem.label).toBe('B');
            expect(secondNavItem.route).toBe('/b');
        });

        it('should render nav items', () => {
            const links = nativeElement.querySelectorAll('[data-testid="desktop-nav-list"] a');

            expect(links.length).toBe(3);

            const homeImage = links[0];
            const firstLink = links[1];
            const secondLink = links[2];

            expect(homeImage.getAttribute('href')).toBe('/home');

            expect(firstLink.textContent).toBe('A');
            expect(firstLink.getAttribute('href')).toBe('/a');

            expect(secondLink.textContent).toBe('B');
            expect(secondLink.getAttribute('href')).toBe('/b');
        });
    });

    describe('mobile menu', () => {
        it('should be closed by default', () => {
            expect(nativeElement.querySelector('.show-mobile-menu')).toBeFalsy();
        });

        it('should open the mobile menu', () => {
            component.openMobileMenu();

            fixture.detectChanges();

            expect(nativeElement.querySelector('.show-mobile-menu')).toBeTruthy();
        });

        it('should close the mobile menu', () => {
            component.openMobileMenu();
            component.closeMobileMenu();

            fixture.detectChanges();

            expect(nativeElement.querySelector('.show-mobile-menu')).toBeFalsy();
        });

        it('should have nav data', () => {
            expect(component.mobileNavItems.length).toBe(2);

            const firstNavItem = component.mobileNavItems[0];
            const secondNavItem = component.mobileNavItems[1];

            expect(firstNavItem.id).toBe('c');
            expect(firstNavItem.label).toBe('C');
            expect(firstNavItem.route).toBe('/c');

            expect(secondNavItem.id).toBe('d');
            expect(secondNavItem.label).toBe('D');
            expect(secondNavItem.route).toBe('/d');
        });

        it('should render the nav items', () => {
            const links = nativeElement.querySelectorAll('[data-testid="mobile-nav-list"] a');

            expect(links.length).toBe(2);

            const firstLink = links[0];
            const secondLink = links[1];

            expect(firstLink.textContent).toBe('C');
            expect(firstLink.getAttribute('href')).toBe('/c');

            expect(secondLink.textContent).toBe('D');
            expect(secondLink.getAttribute('href')).toBe('/d');
        });
    });
});
