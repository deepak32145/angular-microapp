const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({

  name: 'credit-card',

  exposes: {
    './CreditCardModule': './src/app/credit-card/credit-card.module.ts',
  },

  shared: shareAll(),

});