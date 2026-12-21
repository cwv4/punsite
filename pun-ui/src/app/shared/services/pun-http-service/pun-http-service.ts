import { inject, Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class PunHttpService {
    private readonly http = inject(HttpClient);

    getAllPuns(): Observable<string[]> {
        return this.http.get<string[]>('/api/pun/all');
    }
}
