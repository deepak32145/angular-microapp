const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'car-loan',
  exposes: {
    './CarLoanModule': './src/app/car-loan/car-loan-module.ts',
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requireVersion: 'auto' }),
  },
});
