module.exports = function (eleventyConfig) {
  eleventyConfig.setNunjucksEnvironmentOptions({
    trimBlocks: true,
    lstripBlocks: true
  });

  const passthroughDirs = {
    'src/assets': 'assets',
    'src/css': 'css',
    'src/js': 'js'
  };

  for (const [source, dest] of Object.entries(passthroughDirs)) {
    eleventyConfig.addWatchTarget(source);
    eleventyConfig.addPassthroughCopy({ [source]: dest });
  }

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
