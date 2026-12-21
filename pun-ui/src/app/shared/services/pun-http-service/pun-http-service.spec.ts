import { TestBed } from '@angular/core/testing';

import { PunHttpService } from './pun-http-service';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

describe('PunHttpService', () => {
    let service: PunHttpService;
    let httpTesting: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [provideHttpClient(), provideHttpClientTesting()],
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
        const mockPuns = ['This is clearly a pun'];
        let result: string[] | undefined;

        service.getAllPuns().subscribe((puns) => (result = puns));

        const req = httpTesting.expectOne('/api/pun/all');
        expect(req.request.method).toBe('GET');

        req.flush(mockPuns);
        expect(result).toEqual(mockPuns);
    });
});
