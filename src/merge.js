var $ = require('gulp-load-plugins')();
var util = require('./util');
var gulp = require('./settings').gulp;

module.exports = merge;

function merge(options) {
  return function () {
    var jsFilter = $.filter('**/*.js', {
      restore: true,
    });
    var cssFilter = $.filter('**/*.css', {
      restore: true,
    });

    return gulp
      .src(options.src, {sourcemaps: true})
      .pipe(util.keepGlobOrder(options.src))

      .pipe(jsFilter)
        .pipe($.concat(options.js))
      .pipe(jsFilter.restore)

      .pipe(cssFilter)
        .pipe($.concat(options.css))
      .pipe(cssFilter.restore)

      .pipe(gulp.dest(options.dest, {sourcemaps: '.'}))
      ;
  };
}
