function generateMetaTags(config) {
  // Default meta data if not provided in config
  const metaData = config.metaData || {
    charset: 'UTF-8',
    viewport: 'width=device-width, initial-scale=1.0',
    xuaCompatible: 'IE=edge',
    description: config.sharedFields?.metaDescription || 'A modern web application',
    keywords: '',
    author: '',
    robots: 'index, follow',
    generator: 'MetX',
    ogTitle: config.sharedFields?.manifestName || 'My Web App',
    ogDescription: config.sharedFields?.manifestDescription || 'A modern web application',
    ogType: 'website',
    ogUrl: '',
    ogImage: '',
    ogSiteName: config.sharedFields?.manifestName || 'My Web App',
    ogLocale: 'en_US',
    twitterCard: 'summary',
    twitterTitle: config.sharedFields?.manifestName || 'My Web App',
    twitterDescription: config.sharedFields?.manifestDescription || 'A modern web application',
    twitterImage: '',
    twitterSite: '',
    twitterCreator: ''
  };

  // Replace template placeholders
  const replacePlaceholders = (value) => {
    if (typeof value !== 'string') return value;
    return value
      .replace(/\{\{manifestName\}\}/g, config.sharedFields?.manifestName || 'My Web App')
      .replace(/\{\{manifestDescription\}\}/g, config.sharedFields?.manifestDescription || 'A modern web application')
      .replace(/\{\{metaDescription\}\}/g, config.sharedFields?.metaDescription || 'A modern web application');
  };

  // Apply placeholder replacement to all string values
  Object.keys(metaData).forEach(key => {
    metaData[key] = replacePlaceholders(metaData[key]);
  });

  let metaTags = '';
  
  // Basic Meta Tags
  metaTags += `<!-- Basic Meta Tags -->\n`;
  metaTags += `<meta charset="${metaData.charset}">\n`;
  metaTags += `<meta name="viewport" content="${metaData.viewport}">\n`;
  metaTags += `<meta http-equiv="X-UA-Compatible" content="${metaData.xuaCompatible}">\n`;
  
  if (metaData.description) {
    metaTags += `<meta name="description" content="${metaData.description}">\n`;
  }
  if (metaData.keywords) {
    metaTags += `<meta name="keywords" content="${metaData.keywords}">\n`;
  }
  if (metaData.author) {
    metaTags += `<meta name="author" content="${metaData.author}">\n`;
  }
  if (metaData.robots) {
    metaTags += `<meta name="robots" content="${metaData.robots}">\n`;
  }
  if (metaData.generator) {
    metaTags += `<meta name="generator" content="${metaData.generator}">\n`;
  }
  
  // Open Graph Tags
  if (metaData.ogTitle || metaData.ogDescription || metaData.ogImage) {
    metaTags += `\n<!-- Open Graph Tags -->\n`;
    if (metaData.ogTitle) {
      metaTags += `<meta property="og:title" content="${metaData.ogTitle}">\n`;
    }
    if (metaData.ogDescription) {
      metaTags += `<meta property="og:description" content="${metaData.ogDescription}">\n`;
    }
    if (metaData.ogType) {
      metaTags += `<meta property="og:type" content="${metaData.ogType}">\n`;
    }
    if (metaData.ogUrl) {
      metaTags += `<meta property="og:url" content="${metaData.ogUrl}">\n`;
    }
    if (metaData.ogImage) {
      metaTags += `<meta property="og:image" content="${metaData.ogImage}">\n`;
    }
    if (metaData.ogSiteName) {
      metaTags += `<meta property="og:site_name" content="${metaData.ogSiteName}">\n`;
    }
    if (metaData.ogLocale) {
      metaTags += `<meta property="og:locale" content="${metaData.ogLocale}">\n`;
    }
  }
  
  // Twitter Card Tags
  if (metaData.twitterCard || metaData.twitterTitle || metaData.twitterImage) {
    metaTags += `\n<!-- Twitter Card Tags -->\n`;
    if (metaData.twitterCard) {
      metaTags += `<meta name="twitter:card" content="${metaData.twitterCard}">\n`;
    }
    if (metaData.twitterTitle) {
      metaTags += `<meta name="twitter:title" content="${metaData.twitterTitle}">\n`;
    }
    if (metaData.twitterDescription) {
      metaTags += `<meta name="twitter:description" content="${metaData.twitterDescription}">\n`;
    }
    if (metaData.twitterImage) {
      metaTags += `<meta name="twitter:image" content="${metaData.twitterImage}">\n`;
    }
    if (metaData.twitterSite) {
      metaTags += `<meta name="twitter:site" content="${metaData.twitterSite}">\n`;
    }
    if (metaData.twitterCreator) {
      metaTags += `<meta name="twitter:creator" content="${metaData.twitterCreator}">\n`;
    }
  }
  
  // Mobile & Web App Tags (if advanced mode)
  if (config.advancedMode) {
    metaTags += `\n<!-- Mobile & Web App Tags -->\n`;
    if (metaData.mobileWebAppCapable) {
      metaTags += `<meta name="mobile-web-app-capable" content="${metaData.mobileWebAppCapable}">\n`;
    }
    if (metaData.appleMobileWebAppCapable) {
      metaTags += `<meta name="apple-mobile-web-app-capable" content="${metaData.appleMobileWebAppCapable}">\n`;
    }
    if (metaData.appleMobileWebAppStatusBarStyle) {
      metaTags += `<meta name="apple-mobile-web-app-status-bar-style" content="${metaData.appleMobileWebAppStatusBarStyle}">\n`;
    }
    if (metaData.appleMobileWebAppTitle) {
      metaTags += `<meta name="apple-mobile-web-app-title" content="${metaData.appleMobileWebAppTitle}">\n`;
    }
    if (metaData.themeColor) {
      metaTags += `<meta name="theme-color" content="${metaData.themeColor}">\n`;
    }
    if (metaData.applicationName) {
      metaTags += `<meta name="application-name" content="${metaData.applicationName}">\n`;
    }
    if (metaData.msapplicationTileColor) {
      metaTags += `<meta name="msapplication-TileColor" content="${metaData.msapplicationTileColor}">\n`;
    }
    if (metaData.msapplicationTileImage) {
      metaTags += `<meta name="msapplication-TileImage" content="${metaData.msapplicationTileImage}">\n`;
    }
  }
  
  return metaTags;
}

module.exports = {
  generateMetaTags
}; 