#!/usr/bin/env node

const { Command } = require('commander');
const chalk = require('chalk');
const fs = require('fs-extra');
const path = require('path');
const { generateAssets } = require('./generators');
const { readConfigFile, validateConfig } = require('./processor');
const { startInteractiveMode } = require('./interactive');

const program = new Command();

program
  .name('mex')
  .description('🎨 MetaEditX - Generate favicons, meta tags, robots.txt, humans.txt, web manifest files, and app store screenshots')
  .version('1.0.0');

program
  .option('-c, --config <path>', 'Path to config.json file')
  .option('-o, --output <path>', 'Output directory for generated files', './dist')
  .option('-z, --zip', 'Create a zip file with all generated assets')
  .action(async (options) => {
    console.log(chalk.blue('🎨 MetaEditX - Asset Generator'));
    console.log(chalk.gray('Generating your web assets...\n'));

    try {
      let config;

      if (options.config) {
        // Config file mode
        console.log(chalk.blue(`📖 Reading config from: ${options.config}`));
        config = await readConfigFile(options.config);
        
        const validation = validateConfig(config);
        if (!validation.isValid) {
          console.error(chalk.red('❌ Config validation failed:'));
          validation.errors.forEach(error => console.error(chalk.red(`   ${error}`)));
          process.exit(1);
        }
        console.log(chalk.green('✅ Config validation passed'));
      } else {
        // Interactive mode
        console.log(chalk.blue('🎯 Starting interactive mode...'));
        config = await startInteractiveMode();
      }

      console.log(chalk.blue(`📁 Output directory: ${options.output}`));
      console.log(chalk.blue('🚀 Generating assets...\n'));

      const results = await generateAssets(config, options.output, options.zip);
      
      if (results.errors.length > 0) {
        console.error(chalk.red('❌ Error generating assets:'), results.errors[0]);
        process.exit(1);
      }

      console.log(chalk.green('\n🎉 All assets generated in:'), chalk.blue(options.output));
      console.log(chalk.green('✅ Assets generated successfully!'));

    } catch (error) {
      console.error(chalk.red('❌ Error:'), error.message);
      process.exit(1);
    }
  });

program.parse(); 