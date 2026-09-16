import { Component, input } from '@angular/core';

@Component({
    selector: 'app-two-column-list',
    imports: [],
    templateUrl: './two-column-list.html',
    styleUrl: './two-column-list.css',
})
export class TwoColumnList {
    list = input<string[]>([]);
}
