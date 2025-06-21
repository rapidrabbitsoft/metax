function generateHumansTxt(config) {
  // Default humans data if not provided in config
  const humansData = config.humansData || {
    team: [
      {
        name: 'Your Name',
        role: 'Developer',
        twitter: '',
        github: '',
        email: '',
        website: '',
        location: ''
      }
    ],
    site: {
      standards: 'HTML5, CSS3, JavaScript',
      components: 'React, Bootstrap',
      software: 'VS Code, Git',
      hosting: 'Netlify',
      languages: 'en-US',
      lastUpdate: new Date().toLocaleDateString()
    },
    thanks: '',
    sitePurpose: ''
  };

  let humansTxt = '';
  
  // Team Section
  humansTxt += '/* TEAM */\n';
  humansData.team.forEach(member => {
    if (member.name) humansTxt += `Name: ${member.name}\n`;
    if (member.role) humansTxt += `Role: ${member.role}\n`;
    if (member.twitter) humansTxt += `Twitter: ${member.twitter}\n`;
    if (member.github) humansTxt += `GitHub: ${member.github}\n`;
    if (member.email) humansTxt += `Email: ${member.email}\n`;
    if (member.website) humansTxt += `Website: ${member.website}\n`;
    if (member.location) humansTxt += `Location: ${member.location}\n`;
    humansTxt += '\n';
  });
  
  // Site Section
  humansTxt += '/* SITE */\n';
  if (humansData.site.standards) humansTxt += `Standards: ${humansData.site.standards}\n`;
  if (humansData.site.components) humansTxt += `Components: ${humansData.site.components}\n`;
  if (humansData.site.software) humansTxt += `Software: ${humansData.site.software}\n`;
  if (humansData.site.hosting) humansTxt += `Hosting: ${humansData.site.hosting}\n`;
  if (humansData.site.languages) humansTxt += `Languages: ${humansData.site.languages}\n`;
  if (humansData.site.lastUpdate) humansTxt += `Last update: ${humansData.site.lastUpdate}\n`;
  humansTxt += '\n';
  
  // Optional Sections
  if (humansData.thanks) {
    humansTxt += '/* THANKS */\n';
    humansTxt += `${humansData.thanks}\n\n`;
  }
  
  if (humansData.sitePurpose) {
    humansTxt += '/* SITE PURPOSE */\n';
    humansTxt += `${humansData.sitePurpose}\n\n`;
  }
  
  return humansTxt;
}

module.exports = {
  generateHumansTxt
}; 