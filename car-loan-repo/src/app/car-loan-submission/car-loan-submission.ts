import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-car-loan-submission',
  imports: [FormsModule],
  templateUrl: './car-loan-submission.html',
  styleUrl: './car-loan-submission.scss',
})
export class CarLoanSubmissionComponent {
  amount = signal(500000);
  interestRate = signal(9.5);
  duration = signal(5);
  customDuration = signal(7);
  useCustom = signal(false);

  durations = [3, 5, 7];

  emi = computed(() => {
    const p = this.amount();
    const r = this.interestRate() / 12 / 100;
    const n = (this.useCustom() ? this.customDuration() : this.duration()) * 12;
    if (r === 0) return p / n;
    return (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  });

  totalPayable = computed(() => this.emi() * (this.useCustom() ? this.customDuration() : this.duration()) * 12);
  totalInterest = computed(() => this.totalPayable() - this.amount());
  principalPercent = computed(() => (this.amount() / this.totalPayable()) * 100);
  interestPercent = computed(() => 100 - this.principalPercent());

  selectDuration(d: number) {
    this.duration.set(d);
    this.useCustom.set(false);
  }

  selectCustom() { this.useCustom.set(true); }

  formatAmount(val: number): string {
    if (val >= 10000000) return (val / 10000000).toFixed(1) + ' Cr';
    if (val >= 100000) return (val / 100000).toFixed(1) + ' L';
    return val.toLocaleString('en-IN');
  }

  formatCurrency(val: number): string {
    return '₹' + Math.round(val).toLocaleString('en-IN');
  }
}
