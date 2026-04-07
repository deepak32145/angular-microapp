const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'home-loan',
  exposes: {
    './HomeLoanModule': './src/app/home-loan/home-loan-module.ts',
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requireVersion: 'auto' }),
  },
});
