import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CarLoanSubmission } from './car-loan-submission';

describe('CarLoanSubmission', () => {
  let component: CarLoanSubmission;
  let fixture: ComponentFixture<CarLoanSubmission>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CarLoanSubmission],
    }).compileComponents();

    fixture = TestBed.createComponent(CarLoanSubmission);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
