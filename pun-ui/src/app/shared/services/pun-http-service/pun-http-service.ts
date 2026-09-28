import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Pun } from '@models/pun';
import { Observable } from 'rxjs';

@Service()
export class PunHttpService {
    private readonly http = inject(HttpClient);

    getAllPuns(): Observable<Pun[]> {
        return this.http.get<Pun[]>('/api/pun/list/all');
    }
}
