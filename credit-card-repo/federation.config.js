const { withNativeFederation, shareAll } = require('@angular-architects/native-federation/config');

module.exports = withNativeFederation({
  name: 'credit-card',
  exposes: {
    './CreditCardModule': './src/app/credit-card/credit-card-module.ts',
  },
  shared: {
    ...shareAll({ singleton: true, strictVersion: true, requireVersion: 'auto' }),
  },
});
