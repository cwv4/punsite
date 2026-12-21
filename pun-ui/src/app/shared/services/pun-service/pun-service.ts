import { inject, Service } from '@angular/core';
import { PunHttpService } from '@services/pun-http-service/pun-http-service';
import { Observable, shareReplay } from 'rxjs';

@Service()
export class PunService {
    private readonly httpService = inject(PunHttpService);

    private cachedAllPuns$: Observable<string[]> | undefined;

    getAllPuns(): Observable<string[]> {
        this.cachedAllPuns$ ??= this.httpService.getAllPuns().pipe(shareReplay(1));

        return this.cachedAllPuns$;
    }
}
