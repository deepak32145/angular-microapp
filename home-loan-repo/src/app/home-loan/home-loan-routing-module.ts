import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeLoanSubmissionComponent } from '../home-loan-submission/home-loan-submission';

const routes: Routes = [
  { path: '', component: HomeLoanSubmissionComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class HomeLoanRoutingModule {}
