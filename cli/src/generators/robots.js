function generateRobotsTxt(config) {
  // Default robots data if not provided in config
  const robotsData = config.robotsData || {
    userAgentGroups: [
      {
        userAgent: '*',
        disallow: [''],
        allow: [''],
        crawlDelay: '',
        cleanParam: '',
        host: ''
      }
    ],
    sitemap: '',
    comments: ''
  };

  let robotsTxt = '';
  
  // Add comments if provided
  if (robotsData.comments) {
    robotsTxt += `# ${robotsData.comments}\n\n`;
  }
  
  // Generate each user agent group
  robotsData.userAgentGroups.forEach((group, index) => {
    if (index > 0) robotsTxt += '\n';
    
    // User-agent directive
    robotsTxt += `User-agent: ${group.userAgent}\n`;
    
    // Disallow directives
    group.disallow.forEach(path => {
      if (path.trim()) {
        robotsTxt += `Disallow: ${path}\n`;
      }
    });
    
    // Allow directives
    group.allow.forEach(path => {
      if (path.trim()) {
        robotsTxt += `Allow: ${path}\n`;
      }
    });
    
    // Crawl-delay (Bing, Yandex only)
    if (group.crawlDelay && config.advancedMode) {
      robotsTxt += `Crawl-delay: ${group.crawlDelay}\n`;
    }
    
    // Clean-param (Yandex only)
    if (group.cleanParam && config.advancedMode) {
      robotsTxt += `Clean-param: ${group.cleanParam}\n`;
    }
    
    // Host (Yandex only)
    if (group.host && config.advancedMode) {
      robotsTxt += `Host: ${group.host}\n`;
    }
  });
  
  // Add sitemap if provided
  if (robotsData.sitemap) {
    robotsTxt += `\nSitemap: ${robotsData.sitemap}\n`;
  }
  
  return robotsTxt;
}

module.exports = {
  generateRobotsTxt
}; 