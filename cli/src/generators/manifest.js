function generateWebManifest(config) {
  // Default manifest data if not provided in config
  const manifestData = config.manifestData || {
    name: config.sharedFields?.manifestName || 'My Web App',
    shortName: config.sharedFields?.manifestName?.split(' ')[0] || 'App',
    description: config.sharedFields?.manifestDescription || 'A modern web application',
    startUrl: '/',
    display: 'standalone',
    backgroundColor: '#ffffff',
    themeColor: '#000000',
    orientation: 'portrait',
    dir: 'ltr',
    lang: 'en-US',
    scope: '/',
    preferRelatedApplications: false,
    relatedApplications: [],
    categories: [],
    screenshots: []
  };

  const manifest = { ...manifestData };
  
  // Replace template placeholders
  if (manifest.name === '{{manifestName}}') {
    manifest.name = config.sharedFields?.manifestName || 'My Web App';
  }
  if (manifest.description === '{{manifestDescription}}') {
    manifest.description = config.sharedFields?.manifestDescription || 'A modern web application';
  }
  
  // Add favicon paths if available
  if (config.faviconData && config.faviconData.visibleIconSizes && config.faviconData.visibleIconSizes.length > 0) {
    const icons = [];
    const iconPath = config.faviconData.iconPath.startsWith('/') ? config.faviconData.iconPath.slice(1) : config.faviconData.iconPath;
    
    config.faviconData.visibleIconSizes.forEach(icon => {
      if (config.faviconData.selectedSizes[icon.size] || icon.status === 'R') {
        // Handle files that are just extensions (SVG, ICO)
        const filename = icon.filename.startsWith('.') 
          ? `${config.faviconData.iconPrefixName}${icon.filename}`
          : `${config.faviconData.iconPrefixName}-${icon.filename}`;
        
        const iconPath = config.faviconData.iconPath.startsWith('/') ? config.faviconData.iconPath.slice(1) : config.faviconData.iconPath;
        const fullPath = `/${iconPath}/${filename}`;
        
        if (icon.size === 'SVG') {
          icons.push({
            src: fullPath,
            type: 'image/svg+xml',
            purpose: 'any'
          });
        } else if (icon.size === 'ICO') {
          icons.push({
            src: fullPath,
            type: 'image/x-icon',
            sizes: '16x16 32x32'
          });
        } else if (icon.size.includes('×')) {
          const [width, height] = icon.size.split('×').map(Number);
          icons.push({
            src: fullPath,
            type: 'image/png',
            sizes: `${width}x${height}`
          });
        }
      }
    });
    
    if (icons.length > 0) {
      manifest.icons = icons;
    }
  }
  
  // Clean up empty arrays and objects
  Object.keys(manifest).forEach(key => {
    if (Array.isArray(manifest[key]) && manifest[key].length === 0) {
      delete manifest[key];
    }
    if (typeof manifest[key] === 'object' && !Array.isArray(manifest[key]) && Object.keys(manifest[key]).length === 0) {
      delete manifest[key];
    }
  });

  return JSON.stringify(manifest, null, 2);
}

module.exports = {
  generateWebManifest
}; 