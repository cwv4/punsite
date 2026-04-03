import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Card } from './card';

describe('Card', () => {
  let component: Card;
  let fixture: ComponentFixture<Card>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Card],
    }).compileComponents();

    fixture = TestBed.createComponent(Card);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Card text', () => {
    it('should be defined', () => {
      expect(component.cardText).toBeDefined();
      expect(component.cardText()).toBeDefined();
    });

    it('should be empty by default', () => {
      expect(component.cardText()).toBe('');
    });
  });
});
