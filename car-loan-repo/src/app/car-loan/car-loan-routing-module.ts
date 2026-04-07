import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CarLoanSubmissionComponent } from '../car-loan-submission/car-loan-submission';

const routes: Routes = [
  { path: '', component: CarLoanSubmissionComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class CarLoanRoutingModule {}
