module.exports = function (eleventyConfig) {
  ['assets', 'css', 'js'].forEach((directory) => {
    eleventyConfig.addWatchTarget(directory);
  });

  return {
    dir: {
      input: 'src',
      includes: '_includes',
      output: '.'
    },
    templateFormats: ['html'],
    htmlTemplateEngine: 'njk'
  };
};
