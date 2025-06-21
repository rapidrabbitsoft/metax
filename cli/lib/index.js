const fs = require('fs-extra');
const path = require('path');
const { generateRobotsTxt } = require('./generators/robots');
const { generateHumansTxt } = require('./generators/humans');
const { generateWebManifest } = require('./generators/manifest');
const { generateMetaTags } = require('./generators/meta');
const { generateFavicons } = require('./generators/favicons');

/**
 * MetaEditX Library - Generate web assets programmatically
 */
class MetaEditX {
  constructor(options = {}) {
    this.options = {
      outputDir: './output',
      createZip: false,
      ...options
    };
  }

  /**
   * Generate all assets from a configuration object
   * @param {Object} config - Configuration object
   * @returns {Promise<Object>} Generated files and content
   */
  async generateAll(config) {
    const outputDir = this.options.outputDir;
    
    // Ensure output directory exists
    await fs.ensureDir(outputDir);
    
    const results = {
      files: [],
      content: {},
      errors: []
    };

    try {
      // Generate robots.txt
      if (config.robotsData) {
        const robotsContent = generateRobotsTxt(config);
        const robotsPath = path.join(outputDir, 'robots.txt');
        await fs.writeFile(robotsPath, robotsContent);
        results.files.push({ name: 'robots.txt', path: robotsPath });
        results.content.robots = robotsContent;
      }

      // Generate humans.txt
      if (config.humansData) {
        const humansContent = generateHumansTxt(config);
        const humansPath = path.join(outputDir, 'humans.txt');
        await fs.writeFile(humansPath, humansContent);
        results.files.push({ name: 'humans.txt', path: humansPath });
        results.content.humans = humansContent;
      }

      // Generate web manifest
      if (config.manifestData) {
        const manifestContent = generateWebManifest(config);
        const manifestPath = path.join(outputDir, 'manifest.json');
        await fs.writeFile(manifestPath, manifestContent);
        results.files.push({ name: 'manifest.json', path: manifestPath });
        results.content.manifest = manifestContent;
      }

      // Generate meta tags
      if (config.metaData) {
        const metaContent = generateMetaTags(config);
        const metaPath = path.join(outputDir, 'meta-tags.html');
        await fs.writeFile(metaPath, metaContent);
        results.files.push({ name: 'meta-tags.html', path: metaPath });
        results.content.meta = metaContent;
      }

      // Generate favicons
      if (config.faviconData) {
        const faviconContent = await generateFavicons(config, outputDir);
        const faviconPath = path.join(outputDir, 'favicon-links.html');
        await fs.writeFile(faviconPath, faviconContent);
        results.files.push({ name: 'favicon-links.html', path: faviconPath });
        results.content.favicon = faviconContent;
      }

    } catch (error) {
      results.errors.push(error.message);
    }

    return results;
  }

  /**
   * Generate only robots.txt
   * @param {Object} config - Configuration object
   * @returns {string} Generated robots.txt content
   */
  generateRobots(config) {
    return generateRobotsTxt(config);
  }

  /**
   * Generate only humans.txt
   * @param {Object} config - Configuration object
   * @returns {string} Generated humans.txt content
   */
  generateHumans(config) {
    return generateHumansTxt(config);
  }

  /**
   * Generate only web manifest
   * @param {Object} config - Configuration object
   * @returns {string} Generated manifest.json content
   */
  generateManifest(config) {
    return generateWebManifest(config);
  }

  /**
   * Generate only meta tags
   * @param {Object} config - Configuration object
   * @returns {string} Generated meta tags HTML content
   */
  generateMeta(config) {
    return generateMetaTags(config);
  }

  /**
   * Generate only favicons
   * @param {Object} config - Configuration object
   * @param {string} outputDir - Output directory for favicon files
   * @returns {Promise<string>} Generated favicon HTML content
   */
  async generateFavicons(config, outputDir = './output') {
    return await generateFavicons(config, outputDir);
  }

  /**
   * Validate configuration object
   * @param {Object} config - Configuration object to validate
   * @returns {Object} Validation result with isValid and errors
   */
  validateConfig(config) {
    const errors = [];
    
    if (!config) {
      errors.push('Configuration object is required');
      return { isValid: false, errors };
    }

    // Check for required shared fields
    if (!config.sharedFields) {
      errors.push('sharedFields section is required');
    } else {
      if (!config.sharedFields.manifestName) {
        errors.push('sharedFields must include manifestName');
      }
      if (!config.sharedFields.manifestDescription) {
        errors.push('sharedFields must include manifestDescription');
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
}

module.exports = MetaEditX; 