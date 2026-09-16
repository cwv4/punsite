import { Component } from '@angular/core';
import { TwoColumnList } from '@shared/components/two-column-list/two-column-list';

@Component({
    selector: 'app-pun-list',
    imports: [TwoColumnList],
    templateUrl: './pun-list.html',
})
export class PunList {
    punList: string[] = [
        "I would tell you a construction pun, but I'm still working on it.",
        "I used to be a baker, but I couldn't make enough dough.",
        "I'm reading a book about anti-gravity. It's impossible to put down.",
        "I only know 25 letters of the alphabet. I don't know y.",
        "Did you hear about the mathematician who's afraid of negative numbers? He'll stop at nothing to avoid them.",
        'I got a job at a calendar factory, but I got fired for taking a couple of days off.',
        'The scarecrow won an award because he was outstanding in his field.',
        'I used to play piano by ear, but now I use my hands.',
        "I wasn't originally going to get a brain transplant, but then I changed my mind.",
        'Time flies like an arrow. Fruit flies like a banana.',
    ];
}
