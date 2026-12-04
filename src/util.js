var log = require('fancy-log');
var colors = require('ansi-colors');
var path = require('path');
var Transform = require('stream').Transform;
var picomatch = require('picomatch');

module.exports = new Util();

function Util() {
  this.log = logBlue;
  this.error = error;
  this.keepGlobOrder = keepGlobOrder;
}

/**
 * gulp 5 no longer emits files in the order of the globs passed to gulp.src
 * (gulp 4 did). Concatenated bundles rely on that order (*.module.js before
 * the files that use those modules, vendor libraries in their listed order),
 * so re-sort the stream by the first glob each file matches.
 */
function keepGlobOrder(globs) {
  var matchers = [].concat(globs)
    .filter(function (glob) { return glob[0] !== '!'; })
    .map(function (glob) { return picomatch(glob.replace(/^\.\//, ''), {dot: true}); });
  var files = [];

  return new Transform({
    objectMode: true,
    transform: function (file, enc, done) {
      files.push(file);
      done();
    },
    flush: function (done) {
      var stream = this;
      files
        .map(function (file) {
          var relative = path.relative(file.cwd, file.path).split(path.sep).join('/');
          var rank = matchers.findIndex(function (match) { return match(relative); });

          return {
            file: file,
            rank: rank < 0 ? matchers.length : rank,
            depth: relative.split('/').length,
            relative: relative,
          };
        })
        // Within a glob: shallow files first, then by path, so builds are reproducible.
        .sort(function (a, b) {
          return a.rank - b.rank || a.depth - b.depth ||
            (a.relative < b.relative ? -1 : a.relative > b.relative ? 1 : 0);
        })
        .forEach(function (item) { stream.push(item.file); });
      done();
    },
  });
}

// log to console using
function logBlue(msg) {
  log(colors.blue(msg));
}

function error(err) {
  logBlue(err.toString());
  this.emit('end');
}
