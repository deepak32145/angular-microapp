import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { HomeLoanRoutingModule } from './home-loan-routing-module';
import { HomeLoanSubmissionComponent } from '../home-loan-submission/home-loan-submission';

@NgModule({
  imports: [CommonModule, HomeLoanRoutingModule, FormsModule, HomeLoanSubmissionComponent],
})
export class HomeLoanModule {}
