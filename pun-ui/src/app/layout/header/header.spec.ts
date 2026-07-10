import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Header } from './header';
import { provideRouter } from '@angular/router';

describe('Header', () => {
    let component: Header;
    let fixture: ComponentFixture<Header>;
    let nativeElement: HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Header],
            providers: [provideRouter([])],
        }).compileComponents();

        fixture = TestBed.createComponent(Header);

        component = fixture.componentInstance;
        nativeElement = fixture.nativeElement;
    });

    it('should create', () => {
        expect(component).toBeTruthy();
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
    });
});
