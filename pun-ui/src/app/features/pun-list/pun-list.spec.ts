import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PunList } from './pun-list';
import { PunService } from '@shared/services/pun-service/pun-service';
import { delay, of, throwError } from 'rxjs';

describe('PunList', () => {
    let component: PunList;
    let fixture: ComponentFixture<PunList>;
    let nativeElement: HTMLElement;

    let mockPunService: {
        getAllPuns: ReturnType<typeof vi.fn>;
    };

    beforeEach(async () => {
        mockPunService = {
            getAllPuns: vi.fn().mockReturnValue(of([])),
        };

        await TestBed.configureTestingModule({
            imports: [PunList],
            providers: [
                {
                    provide: PunService,
                    useValue: mockPunService,
                },
            ],
        }).compileComponents();

        fixture = TestBed.createComponent(PunList);
        component = fixture.componentInstance;
        await fixture.whenStable();
        nativeElement = fixture.nativeElement;
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });

    describe('pun list', () => {
        beforeEach(() => {
            mockPunService.getAllPuns.mockReturnValue(of([{ punString: 'This is clearly a pun' }]));
            fixture = TestBed.createComponent(PunList);
            component = fixture.componentInstance;
            fixture.detectChanges();
            nativeElement = fixture.nativeElement;
        });

        it('should get puns from PunService', () => {
            expect(component.puns()).toEqual(['This is clearly a pun']);
        });

        it('should put puns in html', () => {
            const punList = nativeElement.querySelectorAll('[data-testid="pun-list"]');
            expect(punList.length).toBe(1);
            expect(punList[0].innerHTML).toBe('This is clearly a pun');
        });
    });

    describe('pun list with multiple', () => {
        beforeEach(() => {
            mockPunService.getAllPuns.mockReturnValue(
                of([
                    { punString: 'Pun1' },
                    { punString: 'Pun2' },
                    { punString: 'Pun3' },
                    { punString: 'Pun4' },
                    { punString: 'Pun5' },
                    { punString: 'Pun6' },
                ]),
            );
            fixture = TestBed.createComponent(PunList);
            component = fixture.componentInstance;
            fixture.detectChanges();
            nativeElement = fixture.nativeElement;
        });

        it('should display all puns', () => {
            const punList = nativeElement.querySelectorAll('[data-testid="pun-list"]');
            expect(punList.length).toBe(6);
            expect(punList[0].innerHTML).toBe('Pun1');
            expect(punList[1].innerHTML).toBe('Pun2');
            expect(punList[2].innerHTML).toBe('Pun3');
            expect(punList[3].innerHTML).toBe('Pun4');
            expect(punList[4].innerHTML).toBe('Pun5');
            expect(punList[5].innerHTML).toBe('Pun6');
        });
    });

    describe('page loading', () => {
        beforeEach(() => {
            vi.useFakeTimers();
            mockPunService.getAllPuns.mockReturnValue(
                of([{ punString: 'This is clearly a pun' }]).pipe(delay(50)),
            );
            fixture = TestBed.createComponent(PunList);
            component = fixture.componentInstance;
            fixture.detectChanges();
            nativeElement = fixture.nativeElement;
        });

        afterEach(() => {
            vi.useRealTimers();
        });

        it('should show loading spinner on component start', async () => {
            const loadingSpinner = nativeElement.querySelector('[data-testid="loading-spinner"]');
            expect(loadingSpinner).toBeTruthy();

            const punList = nativeElement.querySelectorAll('[data-testid="pun-list"]');
            expect(punList.length).toBe(0);
        });

        it('should hide loading spinner on http load', async () => {
            vi.advanceTimersByTime(50);
            fixture.detectChanges();

            const loadingSpinner = nativeElement.querySelector('[data-testid="loading-spinner"]');
            expect(loadingSpinner).toBeFalsy();

            const punList = nativeElement.querySelectorAll('[data-testid="pun-list"]');
            expect(punList.length).toBe(1);
            expect(punList[0].innerHTML).toBe('This is clearly a pun');
        });
    });

    describe('http error', () => {
        it('should show message on http error', () => {
            mockPunService.getAllPuns.mockReturnValue(
                throwError(() => new Error('Mock Pun Service unavailable')),
            );
            fixture = TestBed.createComponent(PunList);
            component = fixture.componentInstance;
            fixture.detectChanges();
            nativeElement = fixture.nativeElement;

            const errorMessage = nativeElement.querySelector('[data-testid="error-message"]');
            expect(errorMessage).toBeTruthy();
            expect(errorMessage?.innerHTML).toBe('No puns to display');

            const punList = nativeElement.querySelectorAll('[data-testid="pun-list"]');
            expect(punList.length).toBe(0);
        });

        it('should not show message on http success', () => {
            mockPunService.getAllPuns.mockReturnValue(of([{ punString: 'This is clearly a pun' }]));
            fixture = TestBed.createComponent(PunList);
            component = fixture.componentInstance;
            fixture.detectChanges();
            nativeElement = fixture.nativeElement;

            const errorMessage = nativeElement.querySelector('[data-testid="error-message"]');
            expect(errorMessage).toBeFalsy();

            const punList = nativeElement.querySelectorAll('[data-testid="pun-list"]');
            expect(punList.length).toBe(1);
            expect(punList[0].innerHTML).toBe('This is clearly a pun');
        });
    });
});
