import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CarLoanRoutingModule } from './car-loan-routing-module';
import { CarLoanSubmissionComponent } from '../car-loan-submission/car-loan-submission';

@NgModule({
  declarations: [CarLoanSubmissionComponent],
  imports: [CommonModule, CarLoanRoutingModule, FormsModule],
})
export class CarLoanModule {}
