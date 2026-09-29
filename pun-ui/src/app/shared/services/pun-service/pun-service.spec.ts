import { TestBed } from '@angular/core/testing';

import { PunService } from './pun-service';
import { PunHttpService } from '@services/pun-http-service/pun-http-service';
import { of } from 'rxjs';

describe('PunService', () => {
    let service: PunService;

    const mockPunHttpService = {
        getAllPuns: vi.fn(),
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                {
                    provide: PunHttpService,
                    useValue: mockPunHttpService,
                },
            ],
        });
        mockPunHttpService.getAllPuns.mockClear();
        service = TestBed.inject(PunService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    describe('get all puns', () => {
        beforeEach(() => {
            mockPunHttpService.getAllPuns.mockReturnValue(
                of([{ punString: 'This is clearly a pun' }]),
            );
        });

        it('should forward pun list from http service first call', () => {
            let result;
            service.getAllPuns().subscribe((value) => (result = value));
            expect(result).toEqual([{ punString: 'This is clearly a pun' }]);
            expect(mockPunHttpService.getAllPuns).toHaveBeenCalledTimes(1);
        });

        it('should use cache for second call', () => {
            let result;
            service.getAllPuns().subscribe((value) => (result = value));
            expect(result).toEqual([{ punString: 'This is clearly a pun' }]);
            expect(mockPunHttpService.getAllPuns).toHaveBeenCalledTimes(1);

            let cachedResult;
            service.getAllPuns().subscribe((value) => (cachedResult = value));
            expect(cachedResult).toEqual([{ punString: 'This is clearly a pun' }]);
            expect(mockPunHttpService.getAllPuns).toHaveBeenCalledTimes(1);
        });
    });
});
