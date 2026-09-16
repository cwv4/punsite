import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TwoColumnList } from './two-column-list';

describe('TwoColumnList', () => {
    let component: TwoColumnList;
    let fixture: ComponentFixture<TwoColumnList>;
    let nativeElement: HTMLElement;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [TwoColumnList],
        }).compileComponents();

        fixture = TestBed.createComponent(TwoColumnList);
        component = fixture.componentInstance;
        nativeElement = fixture.nativeElement;
        await fixture.whenStable();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    describe('two column list', () => {
        it('should exist', () => {
            expect(component.list).toBeTruthy();
        });

        it('shows list elements from input', () => {
            fixture.componentRef.setInput('list', [
                'item1',
                'item2',
                'item3',
                'item4',
                'item5',
                'item6',
            ]);
            fixture.detectChanges();

            const list = nativeElement.querySelectorAll('[data-testid="list"] p');
            expect(list.length).toBe(6);
            expect(list[0].innerHTML).toBe('item1');
            expect(list[1].innerHTML).toBe('item2');
            expect(list[2].innerHTML).toBe('item3');
            expect(list[3].innerHTML).toBe('item4');
            expect(list[4].innerHTML).toBe('item5');
            expect(list[5].innerHTML).toBe('item6');
        });
    });
});
