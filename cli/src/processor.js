const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');
const { generateAssets } = require('./generators');

async function processConfig(configPath, outputDir, createZip = false) {
  try {
    // Read and validate config file
    console.log(chalk.blue(`📖 Reading config from: ${configPath}`));
    
    if (!await fs.pathExists(configPath)) {
      throw new Error(`Config file not found: ${configPath}`);
    }

    const configContent = await fs.readFile(configPath, 'utf8');
    const config = JSON.parse(configContent);

    // Validate config structure
    validateConfig(config);

    // Create output directory
    await fs.ensureDir(outputDir);
    console.log(chalk.blue(`📁 Output directory: ${outputDir}`));

    // Generate assets
    await generateAssets(config, outputDir, createZip);

  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error(`Invalid JSON in config file: ${error.message}`);
    }
    throw error;
  }
}

function validateConfig(config) {
  const requiredSections = ['faviconData', 'sharedFields'];
  
  for (const section of requiredSections) {
    if (!config[section]) {
      throw new Error(`Missing required section in config: ${section}`);
    }
  }

  // Validate faviconData
  if (!config.faviconData.iconPath || !config.faviconData.iconPrefixName) {
    throw new Error('faviconData must include iconPath and iconPrefixName');
  }

  // Validate sharedFields
  if (!config.sharedFields.manifestName || !config.sharedFields.manifestDescription) {
    throw new Error('sharedFields must include manifestName and manifestDescription');
  }

  console.log(chalk.green('✅ Config validation passed'));
}

module.exports = {
  processConfig
}; 