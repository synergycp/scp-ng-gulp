var settings = require('./settings');
var $ = require('gulp-load-plugins')();
var cssnano = require('cssnano');
var gulp = require('./settings').gulp;
var _ = require('lodash');
var util = require('./util');

module.exports = vendor;

function vendor(options) {
  return function () {
    util.log('Copying base vendor assets..');

    var jsFilter = $.filter('**/*.js', {
      restore: true,
    });
    var cssFilter = $.filter('**/*.css', {
      restore: true,
    });

    return gulp
      .src(options.src, {sourcemaps: true})
      .pipe(util.keepGlobOrder(options.src))
      .pipe($.expectFile(options.src))

      .pipe(jsFilter)
        .pipe($.concat(options.dest.js))
        .pipe($.if(settings.isProduction, $.uglify()))
        .pipe(gulp.dest(options.dest.dirJs, {sourcemaps: '.'}))
      .pipe(jsFilter.restore)

      .pipe(cssFilter)
        .pipe($.concat(options.dest.css))
        .pipe($.postcss([cssnano()]))
        .pipe(gulp.dest(options.dest.dirCss))
      .pipe(cssFilter.restore)
      ;
  };
}
