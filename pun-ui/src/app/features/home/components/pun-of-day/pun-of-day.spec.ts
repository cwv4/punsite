import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PunOfDay } from './pun-of-day';

describe('PunOfDay', () => {
  let component: PunOfDay;
  let fixture: ComponentFixture<PunOfDay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PunOfDay],
    }).compileComponents();

    fixture = TestBed.createComponent(PunOfDay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
