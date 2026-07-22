import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Hero } from './hero';

describe('Hero', () => {
    let component: Hero;
    let fixture: ComponentFixture<Hero>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [Hero],
        }).compileComponents();

        fixture = TestBed.createComponent(Hero);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    describe('heading', () => {
        it('should be Punsite by default', () => {
            expect(component.heading()).toBe('Punsite');
        });

        it('should change on input', () => {
            fixture.componentRef.setInput('heading', 'My Heading');

            expect(component.heading()).toBe('My Heading');
        });

        it('should reflect heading value on DOM', () => {
            fixture.componentRef.setInput('heading', 'My Other Heading');

            fixture.detectChanges();

            expect(fixture.nativeElement.querySelector('.heading').innerHTML).toBe(
                'My Other Heading',
            );
        });
    });

    describe('subheading', () => {
        it('should be empty by default', () => {
            expect(component.subheading()).toBe('');
        });

        it('should not exist when empty', () => {
            fixture.componentRef.setInput('subheading', '');

            fixture.detectChanges();

            expect(fixture.nativeElement.querySelector('h2')).toBeFalsy();
        });

        it('should change on input', () => {
            fixture.componentRef.setInput('subheading', 'My Subheading');

            expect(component.subheading()).toBe('My Subheading');
        });

        it('should reflect subheading value on DOM', () => {
            fixture.componentRef.setInput('subheading', 'My Subheading');

            fixture.detectChanges();

            expect(fixture.nativeElement.querySelector('.subheading').innerHTML).toBe(
                'My Subheading',
            );
        });
    });
});
