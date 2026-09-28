import { Component, inject, signal } from '@angular/core';
import { PunService } from '@services/pun-service/pun-service';
import { toSignal } from '@angular/core/rxjs-interop';
import { catchError, finalize, map, of } from 'rxjs';

@Component({
    selector: 'app-pun-list',
    templateUrl: './pun-list.html',
    styleUrl: './pun-list.css',
})
export class PunList {
    readonly punService = inject(PunService);

    readonly loading = signal<boolean>(true);
    readonly error = signal<boolean>(false);

    readonly puns = toSignal(
        this.punService.getAllPuns().pipe(
            map((puns) => (puns ?? []).map((pun) => pun.punString)),
            finalize(() => this.loading.set(false)),
            catchError((error) => {
                console.error(error);
                this.error.set(true);
                return of([]);
            }),
        ),
        {
            initialValue: [],
        },
    );
}
