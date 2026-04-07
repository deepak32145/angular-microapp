const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  remotes: {
    'credit-card': '/credit-card/remoteEntry.json',
    'home-loan': '/home-loan/remoteEntry.json',
    'car-loan': '/car-loan/remoteEntry.json',
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requireVersion: 'auto' }),
  },
  skip: [
    'rxjs/ajax',
    'rxjs/fetch',
    'rxjs/testing',
    'rxjs/webSocket',
  ],
});
