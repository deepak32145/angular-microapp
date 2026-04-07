import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeLoanSubmission } from './home-loan-submission';

describe('HomeLoanSubmission', () => {
  let component: HomeLoanSubmission;
  let fixture: ComponentFixture<HomeLoanSubmission>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HomeLoanSubmission],
    }).compileComponents();

    fixture = TestBed.createComponent(HomeLoanSubmission);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
