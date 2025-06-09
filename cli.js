#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const { convertFile } = require('./index');
const { watchDirectory } = require('./watcher');

const args = process.argv.slice(2);
const command = args[0];

function showHelp() {
  console.log(`
Markdown Blog Generator

Usage:
  node cli.js build <input> <output>    Convert a single markdown file
  node cli.js buildAll <inputDir> <outputDir>    Convert all markdown files in a directory
  node cli.js watch <inputDir> <outputDir>    Watch directory for changes
  node cli.js help    Show this help message

Examples:
  node cli.js build post.md output.html
  node cli.js buildAll ./posts ./output
  node cli.js watch ./posts ./output
  `);
}

function buildFile(input, output) {
  if (!fs.existsSync(input)) {
    console.error(`Error: Input file '${input}' not found`);
    process.exit(1);
  }
  convertFile(input, output);
}

function buildAll(inputDir, outputDir) {
  if (!fs.existsSync(inputDir)) {
    console.error(`Error: Input directory '${inputDir}' not found`);
    process.exit(1);
  }

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  const files = fs.readdirSync(inputDir).filter(f => f.endsWith('.md'));

  console.log(`Found ${files.length} markdown files`);

  files.forEach(file => {
    const inputPath = path.join(inputDir, file);
    const outputPath = path.join(outputDir, file.replace('.md', '.html'));
    convertFile(inputPath, outputPath);
  });

  console.log('Done!');
}

function watch(inputDir, outputDir) {
  if (!fs.existsSync(inputDir)) {
    console.error(`Error: Input directory '${inputDir}' not found`);
    process.exit(1);
  }

  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  watchDirectory(inputDir, outputDir);
}

switch (command) {
  case 'build':
    if (args.length < 3) {
      console.error('Error: build requires input and output arguments');
      showHelp();
      process.exit(1);
    }
    buildFile(args[1], args[2]);
    break;

  case 'buildAll':
    if (args.length < 3) {
      console.error('Error: buildAll requires inputDir and outputDir arguments');
      showHelp();
      process.exit(1);
    }
    buildAll(args[1], args[2]);
    break;

  case 'watch':
    if (args.length < 3) {
      console.error('Error: watch requires inputDir and outputDir arguments');
      showHelp();
      process.exit(1);
    }
    watch(args[1], args[2]);
    break;

  case 'help':
  default:
    showHelp();
    break;
}