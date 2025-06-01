const chokidar = require('chokidar');
const path = require('path');
const { convertFile } = require('./index');

function watchDirectory(dir, outputDir) {
  const watcher = chokidar.watch(path.join(dir, '*.md'), {
    persistent: true,
    ignoreInitial: false
  });

  watcher
    .on('add', filepath => {
      const filename = path.basename(filepath, '.md');
      const outputPath = path.join(outputDir, `${filename}.html`);
      console.log(`File added: ${filepath}`);
      convertFile(filepath, outputPath);
    })
    .on('change', filepath => {
      const filename = path.basename(filepath, '.md');
      const outputPath = path.join(outputDir, `${filename}.html`);
      console.log(`File changed: ${filepath}`);
      convertFile(filepath, outputPath);
    });

  console.log(`Watching ${dir} for markdown files...`);
  return watcher;
}

module.exports = { watchDirectory };