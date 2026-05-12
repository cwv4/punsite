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

    describe('Inputs', () => {
        describe('heading', () => {
            it('should exist', () => {
                expect(component.heading()).toBe('Punsite');
            });

            it('should change on input', () => {
                fixture.componentRef.setInput('heading', 'Test Heading');

                expect(component.heading()).toBe('Test Heading');
            });
        });

        describe('subheading', () => {
            it('should exist', () => {
                expect(component.subheading()).toBe('');
            });

            it('should change on input', () => {
                fixture.componentRef.setInput('subheading', 'Test Subheading');

                expect(component.subheading()).toBe('Test Subheading');
            });
        });
    });
});
