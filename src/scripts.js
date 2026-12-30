var util = require('./util');
var gulp = require('./settings').gulp;
var $ = require('gulp-load-plugins')();

module.exports = {
  app: app,
};

function app(options) {
  return function() {
    return gulp
      .src(options.src, {sourcemaps: true})
      .pipe(util.keepGlobOrder(options.src))

      .pipe($.concat(options.dest))
      .pipe($.ngAnnotatePatched())
      .on('error', util.error)

      .pipe($.uglify({
        output: {comments: 'some'},
      }))
      .on('error', util.error)
      .pipe(gulp.dest('./', {sourcemaps: '.'}))
      ;
  };
}
