import { Routes } from '@angular/router';
import { RemoteViewComponent } from './remote-view/remote-view.component';

export const routes: Routes = [
  { path: 'credit-card', component: RemoteViewComponent, data: { routeKey: 'credit-card' } },
  { path: 'home-loan',   component: RemoteViewComponent, data: { routeKey: 'home-loan' } },
  { path: 'car-loan',    component: RemoteViewComponent, data: { routeKey: 'car-loan' } },
  { path: '', redirectTo: '/credit-card', pathMatch: 'full' },
];
