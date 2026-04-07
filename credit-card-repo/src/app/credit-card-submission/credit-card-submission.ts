import { Component } from '@angular/core';

@Component({
  selector: 'app-credit-card-submission',
  imports: [],
  templateUrl: './credit-card-submission.html',
  styleUrl: './credit-card-submission.scss',
})
export class CreditCardSubmissionComponent {
  application = {
    name: '',
    email: '',
    cardType: '',
    income: 0
  };

  onSubmit() {
    console.log('Credit Card Application Submitted:', this.application);
    alert('Credit Card Application Submitted!');
  }
}
