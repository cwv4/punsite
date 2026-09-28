import { inject, Service } from '@angular/core';
import { PunHttpService } from '@services/pun-http-service/pun-http-service';
import { Observable } from 'rxjs';
import { Pun } from '@models/pun';

@Service()
export class PunService {
    private readonly httpService = inject(PunHttpService);

    getAllPuns(): Observable<Pun[]> {
        return this.httpService.getAllPuns();
    }
}
