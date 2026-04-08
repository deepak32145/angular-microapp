import { createApplication } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';
import { CreditCardSubmissionComponent } from './app/credit-card-submission/credit-card-submission';

createApplication()
  .then(app => {
    const el = createCustomElement(CreditCardSubmissionComponent, { injector: app.injector });
    if (!customElements.get('app-credit-card')) {
      customElements.define('app-credit-card', el);
    }
  })
  .catch(err => console.error('Credit card element failed to load:', err));
