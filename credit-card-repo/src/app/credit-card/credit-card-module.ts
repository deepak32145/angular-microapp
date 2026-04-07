import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { CreditCardRoutingModule } from './credit-card-routing-module';
import { CreditCardSubmissionComponent } from '../credit-card-submission/credit-card-submission';

@NgModule({
  declarations: [CreditCardSubmissionComponent],
  imports: [CommonModule, CreditCardRoutingModule, FormsModule],
})
export class CreditCardModule {}
