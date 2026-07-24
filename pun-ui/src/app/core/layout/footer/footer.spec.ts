import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Footer } from './footer';
import { provideRouter } from '@angular/router';
import { NavigationService } from '@core/navigation/navigation-service';
import { NavItem, NavPlacement } from '@core/navigation/navigation.model';

describe('Footer', () => {
    let component: Footer;
    let fixture: ComponentFixture<Footer>;

    const mockNavService = {
        navForPlacement: vi.fn(),
    };

    mockNavService.navForPlacement.mockImplementation((placement: NavPlacement): NavItem[] => {
        return placement === 'footer'
            ? [
                  { id: 'e', label: 'E', route: '/e', placements: ['footer'] },
                  { id: 'f', label: 'F', route: '/f', placements: ['footer'] },
              ]
            : [];
    });

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Footer],
            providers: [
                provideRouter([]),
                { provide: NavigationService, useValue: mockNavService },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(Footer);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    describe('nav links', () => {
        it('should have nav data', () => {
            expect(component.navItems.length).toBe(2);

            const firstNavItem = component.navItems[0];
            const secondNavItem = component.navItems[1];

            expect(firstNavItem.id).toBe('e');
            expect(firstNavItem.label).toBe('E');
            expect(firstNavItem.route).toBe('/e');

            expect(secondNavItem.id).toBe('f');
            expect(secondNavItem.label).toBe('F');
            expect(secondNavItem.route).toBe('/f');
        });

        it('should render nav items', () => {
            const links = fixture.nativeElement.querySelectorAll(
                '[data-testid="footer-nav-list"] a',
            );

            expect(links.length).toBe(2);

            const firstLink = links[0];
            const secondLink = links[1];

            expect(firstLink.textContent).toBe('E');
            expect(firstLink.getAttribute('href')).toBe('/e');

            expect(secondLink.textContent).toBe('F');
            expect(secondLink.getAttribute('href')).toBe('/f');
        });
    });
});
