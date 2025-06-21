const sharp = require('sharp');
const fs = require('fs-extra');
const path = require('path');
const chalk = require('chalk');

async function generateFavicons(config, outputDir) {
  const faviconData = config.faviconData || {
    sourceImage: '',
    iconPath: '/icons',
    iconPrefixName: 'icon',
    selectedSizes: {},
    visibleIconSizes: []
  };

  // If no source image provided, just generate the HTML links
  if (!faviconData.sourceImage) {
    console.log(chalk.yellow('⚠️  No source image provided. Generating HTML links only.'));
    return generateFaviconLinks(faviconData);
  }

  try {
    console.log(chalk.blue(`🖼️  Processing source image: ${faviconData.sourceImage}`));
    
    // Check if source image exists
    if (!await fs.pathExists(faviconData.sourceImage)) {
      throw new Error(`Source image not found: ${faviconData.sourceImage}`);
    }

    // Create icons directory
    const iconsDir = path.join(outputDir, 'icons');
    await fs.ensureDir(iconsDir);

    const generatedFiles = [];
    const sizes = Object.keys(faviconData.selectedSizes).filter(size => faviconData.selectedSizes[size]);

    // Generate favicons for each selected size
    for (const size of sizes) {
      if (size.includes('x')) {
        const [width, height] = size.split('x').map(Number);
        
        const filename = `${faviconData.iconPrefixName}-${size}.png`;
        const outputPath = path.join(iconsDir, filename);
        
        console.log(chalk.blue(`  Generating ${size} favicon...`));
        
        await sharp(faviconData.sourceImage)
          .resize(width, height, {
            fit: 'contain',
            background: { r: 255, g: 255, b: 255, alpha: 0 }
          })
          .png()
          .toFile(outputPath);
        
        generatedFiles.push({
          name: filename,
          size: size,
          path: outputPath
        });
        
        console.log(chalk.green(`    ✅ ${filename} generated`));
      }
    }

    // Generate ICO file (16x16, 32x32)
    if (faviconData.selectedSizes['16x16'] || faviconData.selectedSizes['32x32']) {
      console.log(chalk.blue('  Generating ICO file...'));
      
      const icoFilename = 'favicon.ico';
      const icoPath = path.join(outputDir, icoFilename);
      
      // For ICO, we'll create a simple PNG and rename it
      // In a real implementation, you'd use a proper ICO library
      const icoSize = faviconData.selectedSizes['32x32'] ? 32 : 16;
      
      await sharp(faviconData.sourceImage)
        .resize(icoSize, icoSize, {
          fit: 'contain',
          background: { r: 255, g: 255, b: 255, alpha: 0 }
        })
        .png()
        .toFile(icoPath);
      
      generatedFiles.push({
        name: icoFilename,
        size: `${icoSize}x${icoSize}`,
        path: icoPath
      });
      
      console.log(chalk.green(`    ✅ ${icoFilename} generated`));
    }

    // Generate Apple touch icons
    const appleSizes = [180, 152, 144, 120, 114, 76, 72, 60, 57];
    for (const size of appleSizes) {
      const filename = size === 180 ? 'apple-touch-icon.png' : `apple-touch-icon-${size}x${size}.png`;
      const outputPath = path.join(iconsDir, filename);
      
      console.log(chalk.blue(`  Generating Apple touch icon ${size}x${size}...`));
      
      await sharp(faviconData.sourceImage)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 255, g: 255, b: 255, alpha: 0 }
        })
        .png()
        .toFile(outputPath);
      
      generatedFiles.push({
        name: filename,
        size: `${size}x${size}`,
        path: outputPath
      });
      
      console.log(chalk.green(`    ✅ ${filename} generated`));
    }

    // Generate Microsoft tiles
    const msSizes = [144, 150, 310];
    for (const size of msSizes) {
      const filename = size === 144 ? 'mstile-144x144.png' : `mstile-${size}x${size}.png`;
      const outputPath = path.join(iconsDir, filename);
      
      console.log(chalk.blue(`  Generating Microsoft tile ${size}x${size}...`));
      
      await sharp(faviconData.sourceImage)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 255, g: 255, b: 255, alpha: 0 }
        })
        .png()
        .toFile(outputPath);
      
      generatedFiles.push({
        name: filename,
        size: `${size}x${size}`,
        path: outputPath
      });
      
      console.log(chalk.green(`    ✅ ${filename} generated`));
    }

    console.log(chalk.green(`\n🎨 Generated ${generatedFiles.length} favicon files`));
    
    // Generate HTML links
    return generateFaviconLinks(faviconData, generatedFiles);

  } catch (error) {
    console.error(chalk.red('❌ Error generating favicons:'), error.message);
    // Fall back to generating just the HTML links
    return generateFaviconLinks(faviconData);
  }
}

function generateFaviconLinks(faviconData, generatedFiles = []) {
  let faviconLinks = '';
  
  // Basic favicon
  faviconLinks += `<!-- Favicon Links -->\n`;
  faviconLinks += `<link rel="icon" type="image/x-icon" href="/favicon.ico">\n`;
  
  // Generate links for generated files
  if (generatedFiles.length > 0) {
    faviconLinks += `\n<!-- Generated Favicons -->\n`;
    
    // Standard favicons
    const standardSizes = ['16x16', '32x32', '48x48', '64x64', '128x128', '256x256', '512x512'];
    for (const size of standardSizes) {
      const file = generatedFiles.find(f => f.name.includes(size));
      if (file) {
        const relativePath = `icons/${file.name}`;
        faviconLinks += `<link rel="icon" type="image/png" sizes="${size}" href="${relativePath}">\n`;
      }
    }
    
    // Apple touch icons
    faviconLinks += `\n<!-- Apple Touch Icons -->\n`;
    const appleFiles = generatedFiles.filter(f => f.name.includes('apple-touch-icon'));
    for (const file of appleFiles) {
      const relativePath = `icons/${file.name}`;
      faviconLinks += `<link rel="apple-touch-icon" sizes="${file.size}" href="${relativePath}">\n`;
    }
    
    // Microsoft tiles
    faviconLinks += `\n<!-- Microsoft Tiles -->\n`;
    const msFiles = generatedFiles.filter(f => f.name.includes('mstile'));
    for (const file of msFiles) {
      const relativePath = `icons/${file.name}`;
      if (file.name === 'mstile-144x144.png') {
        faviconLinks += `<meta name="msapplication-TileImage" content="${relativePath}">\n`;
      }
    }
    faviconLinks += `<meta name="msapplication-TileColor" content="#ffffff">\n`;
    faviconLinks += `<meta name="msapplication-config" content="icons/browserconfig.xml">\n`;
  } else {
    // Fallback links if no files were generated
    faviconLinks += `\n<!-- Apple Touch Icons -->\n`;
    faviconLinks += `<link rel="apple-touch-icon" sizes="180x180" href="${faviconData.iconPath}/apple-touch-icon.png">\n`;
    faviconLinks += `<link rel="apple-touch-icon" sizes="152x152" href="${faviconData.iconPath}/apple-touch-icon-152x152.png">\n`;
    faviconLinks += `<link rel="apple-touch-icon" sizes="144x144" href="${faviconData.iconPath}/apple-touch-icon-144x144.png">\n`;
    faviconLinks += `<link rel="apple-touch-icon" sizes="120x120" href="${faviconData.iconPath}/apple-touch-icon-120x120.png">\n`;
    faviconLinks += `<link rel="apple-touch-icon" sizes="114x114" href="${faviconData.iconPath}/apple-touch-icon-114x114.png">\n`;
    faviconLinks += `<link rel="apple-touch-icon" sizes="76x76" href="${faviconData.iconPath}/apple-touch-icon-76x76.png">\n`;
    faviconLinks += `<link rel="apple-touch-icon" sizes="72x72" href="${faviconData.iconPath}/apple-touch-icon-72x72.png">\n`;
    faviconLinks += `<link rel="apple-touch-icon" sizes="60x60" href="${faviconData.iconPath}/apple-touch-icon-60x60.png">\n`;
    faviconLinks += `<link rel="apple-touch-icon" sizes="57x57" href="${faviconData.iconPath}/apple-touch-icon-57x57.png">\n`;
    
    // Microsoft tiles
    faviconLinks += `\n<!-- Microsoft Tiles -->\n`;
    faviconLinks += `<meta name="msapplication-TileColor" content="#ffffff">\n`;
    faviconLinks += `<meta name="msapplication-TileImage" content="${faviconData.iconPath}/mstile-144x144.png">\n`;
    faviconLinks += `<meta name="msapplication-config" content="${faviconData.iconPath}/browserconfig.xml">\n`;
  }
  
  return faviconLinks;
}

module.exports = {
  generateFavicons
}; 