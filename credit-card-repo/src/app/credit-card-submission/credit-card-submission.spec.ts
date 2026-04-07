import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreditCardSubmission } from './credit-card-submission';

describe('CreditCardSubmission', () => {
  let component: CreditCardSubmission;
  let fixture: ComponentFixture<CreditCardSubmission>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CreditCardSubmission],
    }).compileComponents();

    fixture = TestBed.createComponent(CreditCardSubmission);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
