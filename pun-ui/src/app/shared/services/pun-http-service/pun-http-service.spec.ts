import { TestBed } from '@angular/core/testing';

import { PunHttpService } from './pun-http-service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { PunService } from '@services/pun-service/pun-service';
import { provideHttpClient } from '@angular/common/http';

describe('PunHttpService', () => {
    let service: PunHttpService;
    let httpTesting: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [PunService, provideHttpClient(), provideHttpClientTesting()],
        });
        service = TestBed.inject(PunHttpService);
        httpTesting = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpTesting.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    it('should get all puns', () => {
        const mockPuns = [{ punString: 'This is clearly a pun' }];

        service.getAllPuns().subscribe((puns) => {
            expect(puns).toEqual(mockPuns);
        });

        const req = httpTesting.expectOne('/api/pun/list/all');
        expect(req.request.method).toBe('GET');

        req.flush(mockPuns);
    });
});
