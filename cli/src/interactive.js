const inquirer = require('inquirer');
const chalk = require('chalk');
const { generateAssets } = require('./generators');

async function interactiveMode(outputDir, createZip = false) {
  console.log(chalk.blue('🎯 Interactive Mode - Let\'s configure your assets!\n'));

  const config = await promptForConfig();
  
  console.log(chalk.blue(`📁 Output directory: ${outputDir}`));
  
  // Generate assets
  await generateAssets(config, outputDir, createZip);
}

async function promptForConfig() {
  console.log(chalk.yellow('📋 Let\'s start with the basic configuration...\n'));

  // Basic Configuration
  const basicConfig = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'advancedMode',
      message: 'Enable advanced features? (More detailed configuration options)',
      default: false
    },
    {
      type: 'input',
      name: 'manifestName',
      message: 'What is your app/site name?',
      default: 'My Awesome App',
      validate: (input) => input.trim() ? true : 'Name is required'
    },
    {
      type: 'input',
      name: 'manifestDescription',
      message: 'Describe your app/site:',
      default: 'A modern web application',
      validate: (input) => input.trim() ? true : 'Description is required'
    },
    {
      type: 'input',
      name: 'metaDescription',
      message: 'SEO meta description:',
      default: 'A modern web application with great features'
    }
  ]);

  console.log(chalk.green('\n✅ Basic configuration complete!\n'));

  // Favicon Configuration
  console.log(chalk.yellow('🎨 Favicon Configuration...\n'));
  const faviconConfig = await promptForFaviconConfig();

  // Robots.txt Configuration
  console.log(chalk.yellow('\n🤖 Robots.txt Configuration...\n'));
  const robotsConfig = await promptForRobotsConfig(basicConfig.advancedMode);

  // Humans.txt Configuration
  console.log(chalk.yellow('\n👥 Humans.txt Configuration...\n'));
  const humansConfig = await promptForHumansConfig(basicConfig.advancedMode);

  // Web Manifest Configuration
  console.log(chalk.yellow('\n📱 Web Manifest Configuration...\n'));
  const manifestConfig = await promptForManifestConfig(basicConfig.advancedMode);

  // Meta Tags Configuration
  console.log(chalk.yellow('\n🏷️ Meta Tags Configuration...\n'));
  const metaConfig = await promptForMetaConfig(basicConfig.advancedMode);

  // Asset Selection
  console.log(chalk.yellow('\n📦 Asset Generation Options...\n'));
  const assetSelection = await inquirer.prompt([
    {
      type: 'checkbox',
      name: 'generateAssets',
      message: 'Which assets would you like to generate?',
      choices: [
        { name: 'robots.txt', value: 'robots', checked: true },
        { name: 'humans.txt', value: 'humans', checked: true },
        { name: 'web manifest (manifest.json)', value: 'manifest', checked: true },
        { name: 'meta tags (meta-tags.html)', value: 'meta', checked: true },
        { name: 'favicon links (favicon-links.html)', value: 'favicons', checked: true }
      ]
    }
  ]);

  // Build final config
  const config = {
    advancedMode: basicConfig.advancedMode,
    activeTab: 'icons',
    faviconData: faviconConfig,
    sharedFields: {
      manifestName: basicConfig.manifestName,
      manifestDescription: basicConfig.manifestDescription,
      metaDescription: basicConfig.metaDescription
    },
    robotsData: robotsConfig,
    humansData: humansConfig,
    manifestData: manifestConfig,
    metaData: metaConfig,
    generateRobots: assetSelection.generateAssets.includes('robots'),
    generateHumans: assetSelection.generateAssets.includes('humans'),
    generateManifest: assetSelection.generateAssets.includes('manifest'),
    generateMetaTags: assetSelection.generateAssets.includes('meta')
  };

  console.log(chalk.green('\n🎉 Configuration complete! Generating assets...\n'));
  return config;
}

async function promptForFaviconConfig() {
  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'sourceImage',
      message: 'Path to source image for favicon generation (PNG, JPG, SVG):',
      default: '',
      validate: (input) => {
        if (!input.trim()) return true; // Optional
        const fs = require('fs-extra');
        if (!fs.existsSync(input.trim())) {
          return 'Image file not found. Please provide a valid path.';
        }
        return true;
      }
    },
    {
      type: 'input',
      name: 'iconPath',
      message: 'Icon path (where favicons will be served from):',
      default: '/icons'
    },
    {
      type: 'input',
      name: 'iconPrefixName',
      message: 'Icon prefix name:',
      default: 'icon'
    },
    {
      type: 'checkbox',
      name: 'selectedSizes',
      message: 'Select favicon sizes to generate:',
      choices: [
        { name: '16x16', value: '16x16' },
        { name: '32x32', value: '32x32' },
        { name: '48x48', value: '48x48' },
        { name: '64x64', value: '64x64' },
        { name: '128x128', value: '128x128' },
        { name: '256x256', value: '256x256' },
        { name: '512x512', value: '512x512' }
      ],
      default: ['16x16', '32x32', '48x48', '64x64', '128x128']
    }
  ]);

  // Convert selected sizes to object format
  const selectedSizes = {};
  answers.selectedSizes.forEach(size => {
    selectedSizes[size] = true;
  });

  return {
    sourceImage: answers.sourceImage.trim(),
    iconPath: answers.iconPath,
    iconPrefixName: answers.iconPrefixName,
    selectedSizes,
    visibleIconSizes: answers.selectedSizes
  };
}

async function promptForRobotsConfig(advancedMode) {
  const questions = [
    {
      type: 'input',
      name: 'comments',
      message: 'Comments for robots.txt (optional):',
      default: 'Generated by MetX CLI'
    },
    {
      type: 'input',
      name: 'userAgent',
      message: 'User agent (default: * for all):',
      default: '*'
    },
    {
      type: 'input',
      name: 'disallow',
      message: 'Disallow paths (comma-separated, e.g., /admin,/private):',
      default: ''
    },
    {
      type: 'input',
      name: 'allow',
      message: 'Allow paths (comma-separated, e.g., /public,/api):',
      default: ''
    },
    {
      type: 'input',
      name: 'sitemap',
      message: 'Sitemap URL (optional):',
      default: ''
    }
  ];

  if (advancedMode) {
    questions.push(
      {
        type: 'input',
        name: 'crawlDelay',
        message: 'Crawl delay in seconds (optional):',
        default: ''
      },
      {
        type: 'input',
        name: 'host',
        message: 'Preferred host (optional):',
        default: ''
      }
    );
  }

  const answers = await inquirer.prompt(questions);

  return {
    userAgentGroups: [
      {
        userAgent: answers.userAgent,
        disallow: answers.disallow ? answers.disallow.split(',').map(s => s.trim()) : [''],
        allow: answers.allow ? answers.allow.split(',').map(s => s.trim()) : [''],
        crawlDelay: answers.crawlDelay,
        cleanParam: '',
        host: answers.host
      }
    ],
    sitemap: answers.sitemap,
    comments: answers.comments
  };
}

async function promptForHumansConfig(advancedMode) {
  const questions = [
    {
      type: 'input',
      name: 'name',
      message: 'Your name:',
      default: 'Your Name'
    },
    {
      type: 'input',
      name: 'role',
      message: 'Your role:',
      default: 'Developer'
    },
    {
      type: 'input',
      name: 'twitter',
      message: 'Twitter handle (optional):',
      default: ''
    },
    {
      type: 'input',
      name: 'github',
      message: 'GitHub profile (optional):',
      default: ''
    },
    {
      type: 'input',
      name: 'email',
      message: 'Email (optional):',
      default: ''
    },
    {
      type: 'input',
      name: 'website',
      message: 'Website (optional):',
      default: ''
    },
    {
      type: 'input',
      name: 'location',
      message: 'Location (optional):',
      default: ''
    }
  ];

  const teamAnswers = await inquirer.prompt(questions);

  const siteQuestions = [
    {
      type: 'input',
      name: 'standards',
      message: 'Web standards used:',
      default: 'HTML5, CSS3, JavaScript'
    },
    {
      type: 'input',
      name: 'components',
      message: 'Frameworks/libraries used:',
      default: 'React, Bootstrap'
    },
    {
      type: 'input',
      name: 'software',
      message: 'Development tools:',
      default: 'VS Code, Git'
    },
    {
      type: 'input',
      name: 'hosting',
      message: 'Hosting provider:',
      default: 'Netlify'
    },
    {
      type: 'input',
      name: 'languages',
      message: 'Site language(s):',
      default: 'en-US'
    }
  ];

  const siteAnswers = await inquirer.prompt(siteQuestions);

  const config = {
    team: [teamAnswers],
    site: {
      ...siteAnswers,
      lastUpdate: new Date().toLocaleDateString()
    },
    thanks: '',
    sitePurpose: ''
  };

  if (advancedMode) {
    const advancedAnswers = await inquirer.prompt([
      {
        type: 'input',
        name: 'thanks',
        message: 'Thanks & acknowledgments (optional):',
        default: 'Mozilla, Open Source Community'
      },
      {
        type: 'input',
        name: 'sitePurpose',
        message: 'Site purpose (optional):',
        default: 'This website exists to provide a modern web application experience.'
      }
    ]);

    config.thanks = advancedAnswers.thanks;
    config.sitePurpose = advancedAnswers.sitePurpose;
  }

  return config;
}

async function promptForManifestConfig(advancedMode) {
  const questions = [
    {
      type: 'input',
      name: 'shortName',
      message: 'Short name (for limited space):',
      default: 'MyApp'
    },
    {
      type: 'input',
      name: 'startUrl',
      message: 'Start URL:',
      default: '/'
    },
    {
      type: 'list',
      name: 'display',
      message: 'Display mode:',
      choices: [
        { name: 'standalone', value: 'standalone' },
        { name: 'fullscreen', value: 'fullscreen' },
        { name: 'minimal-ui', value: 'minimal-ui' },
        { name: 'browser', value: 'browser' }
      ],
      default: 'standalone'
    },
    {
      type: 'input',
      name: 'backgroundColor',
      message: 'Background color (hex):',
      default: '#ffffff'
    },
    {
      type: 'input',
      name: 'themeColor',
      message: 'Theme color (hex):',
      default: '#000000'
    }
  ];

  if (advancedMode) {
    questions.push(
      {
        type: 'list',
        name: 'orientation',
        message: 'Orientation:',
        choices: [
          { name: 'any', value: 'any' },
          { name: 'portrait', value: 'portrait' },
          { name: 'landscape', value: 'landscape' }
        ],
        default: 'portrait'
      },
      {
        type: 'list',
        name: 'dir',
        message: 'Text direction:',
        choices: [
          { name: 'ltr (Left to Right)', value: 'ltr' },
          { name: 'rtl (Right to Left)', value: 'rtl' },
          { name: 'auto', value: 'auto' }
        ],
        default: 'ltr'
      },
      {
        type: 'input',
        name: 'lang',
        message: 'Language:',
        default: 'en-US'
      },
      {
        type: 'input',
        name: 'scope',
        message: 'Scope:',
        default: '/'
      }
    );
  }

  const answers = await inquirer.prompt(questions);

  return {
    name: '{{manifestName}}', // Will be replaced with actual value
    shortName: answers.shortName,
    description: '{{manifestDescription}}', // Will be replaced with actual value
    startUrl: answers.startUrl,
    display: answers.display,
    backgroundColor: answers.backgroundColor,
    themeColor: answers.themeColor,
    orientation: answers.orientation || 'portrait',
    dir: answers.dir || 'ltr',
    lang: answers.lang || 'en-US',
    scope: answers.scope || '/'
  };
}

async function promptForMetaConfig(advancedMode) {
  const questions = [
    {
      type: 'input',
      name: 'keywords',
      message: 'Keywords (comma-separated):',
      default: 'web app, modern, features'
    },
    {
      type: 'input',
      name: 'author',
      message: 'Author:',
      default: 'Your Name'
    },
    {
      type: 'input',
      name: 'ogUrl',
      message: 'Open Graph URL:',
      default: 'https://yourapp.com'
    },
    {
      type: 'input',
      name: 'ogImage',
      message: 'Open Graph image URL:',
      default: 'https://yourapp.com/og-image.jpg'
    },
    {
      type: 'input',
      name: 'twitterImage',
      message: 'Twitter image URL:',
      default: 'https://yourapp.com/twitter-image.jpg'
    },
    {
      type: 'input',
      name: 'twitterSite',
      message: 'Twitter site handle:',
      default: '@yourhandle'
    },
    {
      type: 'input',
      name: 'twitterCreator',
      message: 'Twitter creator handle:',
      default: '@yourhandle'
    }
  ];

  if (advancedMode) {
    questions.push(
      {
        type: 'input',
        name: 'themeColor',
        message: 'Theme color (hex):',
        default: '#000000'
      },
      {
        type: 'input',
        name: 'applicationName',
        message: 'Application name:',
        default: '{{manifestName}}'
      }
    );
  }

  const answers = await inquirer.prompt(questions);

  return {
    charset: 'UTF-8',
    viewport: 'width=device-width, initial-scale=1.0',
    xuaCompatible: 'IE=edge',
    description: '{{metaDescription}}', // Will be replaced with actual value
    keywords: answers.keywords,
    author: answers.author,
    robots: 'index, follow',
    generator: 'MetX',
    ogTitle: '{{manifestName}}', // Will be replaced with actual value
    ogDescription: '{{manifestDescription}}', // Will be replaced with actual value
    ogType: 'website',
    ogUrl: answers.ogUrl,
    ogImage: answers.ogImage,
    ogSiteName: '{{manifestName}}', // Will be replaced with actual value
    ogLocale: 'en_US',
    twitterCard: 'summary',
    twitterTitle: '{{manifestName}}', // Will be replaced with actual value
    twitterDescription: '{{manifestDescription}}', // Will be replaced with actual value
    twitterImage: answers.twitterImage,
    twitterSite: answers.twitterSite,
    twitterCreator: answers.twitterCreator,
    themeColor: answers.themeColor || '#000000',
    applicationName: answers.applicationName || '{{manifestName}}'
  };
}

module.exports = {
  interactiveMode
}; 