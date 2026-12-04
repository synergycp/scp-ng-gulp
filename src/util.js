var log = require('fancy-log');
var colors = require('ansi-colors');

module.exports = new Util();

function Util() {
  this.log = logBlue;
  this.error = error;
}

// log to console using
function logBlue(msg) {
  log(colors.blue(msg));
}

function error(err) {
  logBlue(err.toString());
  this.emit('end');
}
