import { createApplication } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';
import { CarLoanSubmissionComponent } from './app/car-loan-submission/car-loan-submission';

createApplication()
  .then(app => {
    const el = createCustomElement(CarLoanSubmissionComponent, { injector: app.injector });
    if (!customElements.get('app-car-loan')) {
      customElements.define('app-car-loan', el);
    }
  })
  .catch(err => console.error('Car loan element failed to load:', err));
