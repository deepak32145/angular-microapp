import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CreditCardSubmissionComponent } from '../credit-card-submission/credit-card-submission';

const routes: Routes = [
  { path: '', component: CreditCardSubmissionComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CreditCardRoutingModule {}
