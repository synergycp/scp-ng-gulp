var util = require('./util');
var $ = require('gulp-load-plugins')();
var _ = require('lodash');
var sass = require('gulp-sass')(require('sass'));
var cssnano = require('cssnano');
var reload = require('./sync').reload;
var settings = require('./settings');
var gulp = settings.gulp;

module.exports = {
  add: add,
  rtl: rtl,
};

function add(options) {
  return function () {
    options = _.defaults({}, options, {
      sass: {
        includePaths: [options.base],
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'slash-div', 'if-function'],
      },
    });

    var addRtlSuffix = $.rename(function (path) {
      path.basename += "-rtl";

      return path;
    });

    // base keeps sub-folders (e.g. themes/) in the output, as compass did.
    var srcOptions = {sourcemaps: !!options.useSourceMaps};
    if (options.base) {
      srcOptions.base = options.base;
    }

    util.log('Building application styles..');

    return gulp
      .src(options.src, srcOptions)

      .pipe(sass(options.sass))
      .on('error', util.error)

      .pipe($.if(options.rtl, $.rtlcss()))

      .pipe($.if(settings.isProduction, $.postcss([cssnano()])))

      .pipe($.if(options.rtl, addRtlSuffix))

      .pipe(gulp.dest(options.dest, {sourcemaps: !!options.useSourceMaps}))
      .pipe(reload({
        stream: true,
      }))
      ;
  };
}

function rtl(options) {
  options = _.assign({}, options, {
    rtl: true,
  });
  util.log('Building application RTL styles..');

  return add(options);
}
