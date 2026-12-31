var settings = require('./settings');

module.exports = production;

function production() {
  return function (done) {
    settings.isProduction = true;
    settings.useSourceMaps = false;
    done();
  };
}
