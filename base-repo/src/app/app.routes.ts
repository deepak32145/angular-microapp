import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: 'credit-card',
    loadChildren: () =>
      loadRemoteModule('credit-card', './CreditCardModule').then(
        (m) => m.CreditCardModule
      ),
  },
  {
    path: 'home-loan',
    loadChildren: () =>
      loadRemoteModule('home-loan', './HomeLoanModule').then(
        (m) => m.HomeLoanModule
      ),
  },
  {
    path: 'car-loan',
    loadChildren: () =>
      loadRemoteModule('car-loan', './CarLoanModule').then(
        (m) => m.CarLoanModule
      ),
  },
  { path: '', redirectTo: '/credit-card', pathMatch: 'full' },
];
