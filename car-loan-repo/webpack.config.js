const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({

  name: 'car-loan',

  exposes: {
    './CarLoanModule': './src/app/car-loan/car-loan.module.ts',
  },

  shared: shareAll(),

});