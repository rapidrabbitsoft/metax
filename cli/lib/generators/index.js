const { generateRobotsTxt } = require('./robots');
const { generateHumansTxt } = require('./humans');
const { generateManifest } = require('./manifest');
const { generateMetaTags } = require('./meta');
const { generateFavicons } = require('./favicons');

module.exports = {
  generateRobotsTxt,
  generateHumansTxt,
  generateManifest,
  generateMetaTags,
  generateFavicons
}; 