const fs = require('fs');
const path = require('path');

const defaultConfig = {
  inputDir: './posts',
  outputDir: './output',
  template: 'default',
  title: 'My Blog',
  author: '',
  cssFile: 'style.css'
};

function loadConfig(configPath = './blog.config.json') {
  if (fs.existsSync(configPath)) {
    try {
      const userConfig = JSON.parse(fs.readFileSync(configPath, 'utf-8'));
      return { ...defaultConfig, ...userConfig };
    } catch (err) {
      console.warn(`Warning: Could not parse config file, using defaults`);
      return defaultConfig;
    }
  }
  return defaultConfig;
}

function createConfig(configPath = './blog.config.json') {
  if (fs.existsSync(configPath)) {
    console.log('Config file already exists');
    return;
  }

  fs.writeFileSync(configPath, JSON.stringify(defaultConfig, null, 2));
  console.log(`Created config file at ${configPath}`);
}

module.exports = { loadConfig, createConfig, defaultConfig };