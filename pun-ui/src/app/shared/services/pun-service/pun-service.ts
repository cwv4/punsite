import { inject, Service } from '@angular/core';
import { PunHttpService } from '@services/pun-http-service/pun-http-service';
import { Observable, shareReplay } from 'rxjs';
import { Pun } from '@models/pun';

@Service()
export class PunService {
    private readonly httpService = inject(PunHttpService);

    private cachedAllPuns$: Observable<Pun[]> | undefined;

    getAllPuns(): Observable<Pun[]> {
        this.cachedAllPuns$ ??= this.httpService.getAllPuns().pipe(shareReplay(1));

        return this.cachedAllPuns$;
    }
}
