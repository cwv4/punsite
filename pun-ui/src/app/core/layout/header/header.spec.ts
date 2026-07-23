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
            const firstNavItem = component.desktopNavItems[0];
            const secondNavItem = component.desktopNavItems[1];

            expect(firstNavItem.id).toBe('a');
            expect(firstNavItem.label).toBe('A');
            expect(firstNavItem.route).toBe('/a');
            expect(secondNavItem.id).toBe('b');
            expect(secondNavItem.label).toBe('B');
            expect(secondNavItem.route).toBe('/b');
            expect(component.desktopNavItems[2]).toBeUndefined();
        });

        it('should render nav items', () => {
            const optionalRenderedNavList = nativeElement.querySelector(
                '[data-testid="desktop-nav-list"]',
            );

            expect(optionalRenderedNavList).toBeTruthy();
            const renderedNavList = optionalRenderedNavList as HTMLElement;

            const links = renderedNavList.querySelectorAll('a');

            const homeImage = links[0];
            const firstLink = links[1];
            const secondLink = links[2];

            expect(homeImage.getAttribute('href')).toBe('/home');
            expect(firstLink.innerHTML).toBe('A');
            expect(firstLink.getAttribute('href')).toBe('/a');
            expect(secondLink.innerHTML).toBe('B');
            expect(secondLink.getAttribute('href')).toBe('/b');
            expect(links[3]).toBeUndefined();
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
            const firstNavItem = component.mobileNavItems[0];
            const secondNavItem = component.mobileNavItems[1];

            expect(firstNavItem.id).toBe('c');
            expect(firstNavItem.label).toBe('C');
            expect(firstNavItem.route).toBe('/c');

            expect(secondNavItem.id).toBe('d');
            expect(secondNavItem.label).toBe('D');
            expect(secondNavItem.route).toBe('/d');

            expect(component.desktopNavItems[2]).toBeUndefined();
        });

        it('should render the nav items', () => {
            const optionalRenderedNavList = nativeElement.querySelector(
                '[data-testid="mobile-nav-list"]',
            );

            expect(optionalRenderedNavList).toBeTruthy();
            const renderedNavList = optionalRenderedNavList as HTMLElement;

            const links = renderedNavList.querySelectorAll('a');

            const firstLink = links[0];
            const secondLink = links[1];

            expect(firstLink.innerHTML).toBe('C');
            expect(firstLink.getAttribute('href')).toBe('/c');
            expect(secondLink.innerHTML).toBe('D');
            expect(secondLink.getAttribute('href')).toBe('/d');
            expect(links[2]).toBeUndefined();
        });
    });
});
