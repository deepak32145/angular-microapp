import { Component } from '@angular/core';

@Component({
  selector: 'app-home-loan-submission',
  imports: [],
  templateUrl: './home-loan-submission.html',
  styleUrl: './home-loan-submission.scss',
})
export class HomeLoanSubmissionComponent {
  application = {
    name: '',
    email: '',
    address: '',
    loanAmount: 0,
    income: 0
  };

  onSubmit() {
    console.log('Home Loan Application Submitted:', this.application);
    alert('Home Loan Application Submitted!');
  }
}
