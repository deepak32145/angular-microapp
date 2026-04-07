import { initFederation } from '@angular-architects/native-federation';

initFederation({
  'credit-card': '/credit-card/remoteEntry.json',
  'home-loan': '/home-loan/remoteEntry.json',
  'car-loan': '/car-loan/remoteEntry.json',
})
  .catch(err => console.error(err))
  .then(() => import('./bootstrap'))
  .catch(err => console.error(err));
