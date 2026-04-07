import { Component } from '@angular/core';

@Component({
  selector: 'app-car-loan-submission',
  imports: [],
  templateUrl: './car-loan-submission.html',
  styleUrl: './car-loan-submission.scss',
})
export class CarLoanSubmissionComponent {
  application = {
    name: '',
    email: '',
    carModel: '',
    loanAmount: 0,
    income: 0
  };

  onSubmit() {
    console.log('Car Loan Application Submitted:', this.application);
    alert('Car Loan Application Submitted!');
  }
}
