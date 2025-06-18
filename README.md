# Markdown Blog Generator

A simple tool to convert markdown files into static HTML blog pages.

## Installation

```bash
npm install
```

## Usage

### Convert single file
```bash
node cli.js build input.md output.html
```

### Convert all files in directory
```bash
node cli.js buildAll ./posts ./output
```

### Watch for changes
```bash
node cli.js watch ./posts ./output
```

## Configuration

Create a `blog.config.json` file:

```json
{
  "inputDir": "./posts",
  "outputDir": "./output",
  "title": "My Blog",
  "author": "Your Name"
}
```

## Features

- Markdown to HTML conversion
- Custom CSS styling
- File watching for auto-rebuild
- Simple CLI interface
- Configurable via JSON

## License

MIT