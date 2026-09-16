import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PunList } from './pun-list';

describe('PunList', () => {
    let component: PunList;
    let fixture: ComponentFixture<PunList>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [PunList],
        }).compileComponents();

        fixture = TestBed.createComponent(PunList);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    describe('pun list', () => {
        it('should exist', () => {
            expect(component.punList).toBeTruthy();
            expect(component.punList.length).toBeGreaterThan(0);
        });
    });
});
