import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContainerWide } from './container-wide';

describe('ContainerWide', () => {
    let component: ContainerWide;
    let fixture: ComponentFixture<ContainerWide>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ContainerWide],
        }).compileComponents();

        fixture = TestBed.createComponent(ContainerWide);
        component = fixture.componentInstance;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
