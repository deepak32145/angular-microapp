import { createApplication } from '@angular/platform-browser';
import { createCustomElement } from '@angular/elements';
import { HomeLoanSubmissionComponent } from './app/home-loan-submission/home-loan-submission';

createApplication()
  .then(app => {
    const el = createCustomElement(HomeLoanSubmissionComponent, { injector: app.injector });
    if (!customElements.get('app-home-loan')) {
      customElements.define('app-home-loan', el);
    }
  })
  .catch(err => console.error('Home loan element failed to load:', err));
