const MetaEditX = require('../lib/index');

// Example configuration
const config = {
  sharedFields: {
    siteName: "My Awesome Website",
    siteUrl: "https://example.com",
    siteDescription: "A fantastic website built with modern web technologies",
    manifestName: "My Awesome App",
    manifestDescription: "A progressive web app for awesome experiences"
  },
  faviconData: {
    sourceImage: "./logo.png",
    iconPath: "/icons",
    iconPrefixName: "icon",
    selectedSizes: {
      "16x16": true,
      "32x32": true,
      "48x48": true,
      "64x64": true,
      "128x128": true
    },
    visibleIconSizes: ["16x16", "32x32", "48x48", "64x64", "128x128"]
  },
  metaData: {
    title: "My Awesome Website",
    description: "A fantastic website built with modern web technologies",
    keywords: "awesome, website, modern, web",
    author: "John Doe",
    robots: "index, follow",
    viewport: "width=device-width, initial-scale=1.0",
    charset: "UTF-8",
    language: "en",
    ogTitle: "My Awesome Website",
    ogDescription: "A fantastic website built with modern web technologies",
    ogImage: "https://example.com/og-image.jpg",
    ogUrl: "https://example.com",
    ogType: "website",
    twitterCard: "summary_large_image",
    twitterSite: "@johndoe",
    twitterCreator: "@johndoe"
  },
  robotsData: {
    userAgentGroups: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: ["/admin", "/private"],
        crawlDelay: 1
      }
    ],
    sitemap: "https://example.com/sitemap.xml"
  },
  humansData: {
    team: [
      {
        name: "John Doe",
        role: "Developer",
        contact: {
          email: "john@example.com",
          twitter: "@johndoe"
        }
      }
    ],
    site: {
      lastUpdate: "2024-01-01",
      language: "en",
      doctype: "HTML5",
      ide: "VS Code"
    }
  },
  manifestData: {
    name: "My Awesome App",
    shortName: "Awesome",
    description: "A progressive web app for awesome experiences",
    startUrl: "/",
    display: "standalone",
    backgroundColor: "#ffffff",
    themeColor: "#007bff",
    orientation: "portrait",
    scope: "/",
    icons: [
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png"
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png"
      }
    ]
  }
};

async function example() {
  // Initialize MetaEditX
  const metaeditx = new MetaEditX({
    outputDir: './generated-assets'
  });

  // Validate configuration
  const validation = metaeditx.validateConfig(config);
  if (!validation.isValid) {
    console.error('Configuration errors:', validation.errors);
    return;
  }

  console.log('✅ Configuration is valid');

  // Generate all assets
  console.log('🚀 Generating all assets...');
  const results = await metaeditx.generateAll(config);
  
  if (results.errors.length > 0) {
    console.error('❌ Errors occurred:', results.errors);
  } else {
    console.log('✅ All assets generated successfully!');
    console.log('📁 Generated files:', results.files.map(f => f.name));
  }

  // Example: Generate only robots.txt
  console.log('\n🤖 Generating only robots.txt...');
  const robotsContent = metaeditx.generateRobots(config);
  console.log('Robots.txt content:', robotsContent);

  // Example: Generate only meta tags
  console.log('\n🏷️ Generating only meta tags...');
  const metaContent = metaeditx.generateMeta(config);
  console.log('Meta tags content:', metaContent);

  // Example: Generate only favicons (without saving files)
  console.log('\n🎨 Generating only favicon HTML...');
  const faviconContent = await metaeditx.generateFavicons(config, './temp-favicons');
  console.log('Favicon HTML content:', faviconContent);
}

// Run the example
example().catch(console.error); 