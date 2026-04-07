const { shareAll, withModuleFederationPlugin } = require('@angular-architects/module-federation/webpack');

module.exports = withModuleFederationPlugin({

  name: 'base-repo',

  remotes: {
    'credit-card': 'credit-card@http://localhost:4200/credit-card/remoteEntry.js',
    'home-loan': 'home-loan@http://localhost:4200/home-loan/remoteEntry.js',
    'car-loan': 'car-loan@http://localhost:4200/car-loan/remoteEntry.js',
  },

  shared: shareAll(),

});