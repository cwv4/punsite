import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardList } from './card-list';

describe('CardList', () => {
  let component: CardList;
  let fixture: ComponentFixture<CardList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardList],
    }).compileComponents();

    fixture = TestBed.createComponent(CardList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Card text list', () => {
    it('should be defined', () => {
      expect(component.cardTextList).toBeDefined();
      expect(component.cardTextList()).toBeDefined();
    });

    it('should be an empty array by default', () => {
      expect(component.cardTextList()).toEqual([]);
    });
  });
});
