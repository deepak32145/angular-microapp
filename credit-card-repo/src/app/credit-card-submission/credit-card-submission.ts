import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-credit-card-submission',
  imports: [FormsModule],
  templateUrl: './credit-card-submission.html',
  styleUrl: './credit-card-submission.scss',
})
export class CreditCardSubmissionComponent {
  balance = signal(50000);
  interestRate = signal(36);
  duration = signal(12);
  useCustom = signal(false);
  customDuration = signal(18);

  durations = [6, 12, 24];

  emi = computed(() => {
    const p = this.balance();
    const r = this.interestRate() / 12 / 100;
    const n = this.useCustom() ? this.customDuration() : this.duration();
    if (r === 0) return p / n;
    return (p * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
  });

  totalPayable = computed(() => this.emi() * (this.useCustom() ? this.customDuration() : this.duration()));
  totalInterest = computed(() => this.totalPayable() - this.balance());
  principalPercent = computed(() => (this.balance() / this.totalPayable()) * 100);
  interestPercent = computed(() => 100 - this.principalPercent());

  selectDuration(d: number) {
    this.duration.set(d);
    this.useCustom.set(false);
  }

  selectCustom() { this.useCustom.set(true); }

  formatAmount(val: number): string {
    if (val >= 100000) return (val / 100000).toFixed(1) + ' L';
    return '₹' + val.toLocaleString('en-IN');
  }

  formatCurrency(val: number): string {
    return '₹' + Math.round(val).toLocaleString('en-IN');
  }
}
