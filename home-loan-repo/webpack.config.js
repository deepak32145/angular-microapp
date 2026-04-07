const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({

  name: 'home-loan',

  exposes: {
    './HomeLoanModule': './src/app/home-loan/home-loan.module.ts',
  },

  shared: shareAll(),

});