const fs = require('fs');
const path = require('path');
const marked = require('marked');

function parseMarkdown(filePath) {
  const content = fs.readFileSync(filePath, 'utf-8');
  const html = marked.parse(content);
  return html;
}

function convertFile(inputPath, outputPath) {
  try {
    const html = parseMarkdown(inputPath);
    fs.writeFileSync(outputPath, html);
    console.log(`Converted: ${inputPath} -> ${outputPath}`);
  } catch (err) {
    console.error(`Error converting ${inputPath}:`, err.message);
  }
}

// test
if (require.main === module) {
  console.log('Markdown Blog Generator v0.1');

  const testMd = process.argv[2];
  if (testMd) {
    const outputFile = testMd.replace('.md', '.html');
    convertFile(testMd, outputFile);
  }
}

module.exports = { parseMarkdown, convertFile };