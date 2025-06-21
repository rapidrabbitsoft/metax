const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');
const JSZip = require('jszip');
const { generateRobotsTxt } = require('./generators/robots');
const { generateHumansTxt } = require('./generators/humans');
const { generateWebManifest } = require('./generators/manifest');
const { generateMetaTags } = require('./generators/meta');
const { generateFavicons } = require('./generators/favicons');

async function generateAssets(config, outputDir, createZip = false) {
  const files = [];
  
  console.log(chalk.blue('🚀 Generating assets...\n'));

  try {
    // Ensure output directory exists
    await fs.ensureDir(outputDir);

    // Generate robots.txt
    if (config.generateRobots !== false) {
      console.log(chalk.yellow('🤖 Generating robots.txt...'));
      const robotsContent = generateRobotsTxt(config);
      const robotsPath = path.join(outputDir, 'robots.txt');
      await fs.writeFile(robotsPath, robotsContent);
      files.push({ name: 'robots.txt', content: robotsContent });
      console.log(chalk.green('✅ robots.txt generated'));
    }

    // Generate humans.txt
    if (config.generateHumans !== false) {
      console.log(chalk.yellow('👥 Generating humans.txt...'));
      const humansContent = generateHumansTxt(config);
      const humansPath = path.join(outputDir, 'humans.txt');
      await fs.writeFile(humansPath, humansContent);
      files.push({ name: 'humans.txt', content: humansContent });
      console.log(chalk.green('✅ humans.txt generated'));
    }

    // Generate web manifest
    if (config.generateManifest !== false) {
      console.log(chalk.yellow('📱 Generating web manifest...'));
      const manifestContent = generateWebManifest(config);
      const manifestPath = path.join(outputDir, 'manifest.json');
      await fs.writeFile(manifestPath, manifestContent);
      files.push({ name: 'manifest.json', content: manifestContent });
      console.log(chalk.green('✅ manifest.json generated'));
    }

    // Generate meta tags
    if (config.generateMetaTags !== false) {
      console.log(chalk.yellow('🏷️ Generating meta tags...'));
      const metaContent = generateMetaTags(config);
      const metaPath = path.join(outputDir, 'meta-tags.html');
      await fs.writeFile(metaPath, metaContent);
      files.push({ name: 'meta-tags.html', content: metaContent });
      console.log(chalk.green('✅ meta-tags.html generated'));
    }

    // Generate favicons (placeholder for now)
    console.log(chalk.yellow('🎨 Generating favicon references...'));
    const faviconContent = await generateFavicons(config, outputDir);
    const faviconPath = path.join(outputDir, 'favicon-links.html');
    await fs.writeFile(faviconPath, faviconContent);
    files.push({ name: 'favicon-links.html', content: faviconContent });
    console.log(chalk.green('✅ favicon-links.html generated'));

    // Create zip file if requested
    if (createZip) {
      console.log(chalk.yellow('📦 Creating zip archive...'));
      await createZipArchive(files, outputDir);
      console.log(chalk.green('✅ metx-assets.zip created'));
    }

    console.log(chalk.green(`\n🎉 All assets generated in: ${outputDir}`));

  } catch (error) {
    console.error(chalk.red('❌ Error generating assets:'), error.message);
    throw error;
  }
}

async function createZipArchive(files, outputDir) {
  const zip = new JSZip();
  
  // Add all files to zip
  files.forEach(file => {
    zip.file(file.name, file.content);
  });

  // Generate zip file
  const zipContent = await zip.generateAsync({ type: 'nodebuffer' });
  const zipPath = path.join(outputDir, 'metx-assets.zip');
  await fs.writeFile(zipPath, zipContent);
}

module.exports = {
  generateAssets
}; 