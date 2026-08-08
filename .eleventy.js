module.exports = function (eleventyConfig) {
  eleventyConfig.setNunjucksEnvironmentOptions({
    trimBlocks: true,
    lstripBlocks: true
  });

  ['assets', 'css', 'js'].forEach((directory) => {
    eleventyConfig.addWatchTarget(directory);
    eleventyConfig.addPassthroughCopy(directory);
  });

  return {
    dir: {
      input: 'src',
      includes: '_includes',
      output: 'dist'
    },
    templateFormats: ['html', 'md'],
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk'
  };
};
