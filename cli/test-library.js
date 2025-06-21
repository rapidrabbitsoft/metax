const MetaEditX = require('./lib/index');

// Simple test configuration
const testConfig = {
  sharedFields: {
    siteName: "Test Website",
    siteUrl: "https://test.com",
    siteDescription: "A test website",
    manifestName: "Test App",
    manifestDescription: "A test app"
  },
  metaData: {
    title: "Test Website",
    description: "A test website",
    keywords: "test, website",
    author: "Test Author",
    robots: "index, follow",
    viewport: "width=device-width, initial-scale=1.0",
    charset: "UTF-8",
    language: "en"
  },
  robotsData: {
    userAgentGroups: [
      {
        userAgent: "*",
        allow: ["/"],
        disallow: ["/admin"]
      }
    ],
    sitemap: "https://test.com/sitemap.xml"
  }
};

async function testLibrary() {
  console.log('🧪 Testing MetaEditX Library...\n');

  const metaeditx = new MetaEditX({
    outputDir: './test-library-output'
  });

  // Test validation
  console.log('1. Testing configuration validation...');
  const validation = metaeditx.validateConfig(testConfig);
  console.log('   Valid:', validation.isValid);
  if (!validation.isValid) {
    console.log('   Errors:', validation.errors);
  }

  // Test individual generators
  console.log('\n2. Testing individual generators...');
  
  const robotsContent = metaeditx.generateRobots(testConfig);
  console.log('   Robots.txt generated:', robotsContent.length > 0);
  
  const metaContent = metaeditx.generateMeta(testConfig);
  console.log('   Meta tags generated:', metaContent.length > 0);
  
  const humansContent = metaeditx.generateHumans(testConfig);
  console.log('   Humans.txt generated:', humansContent.length > 0);
  
  const manifestContent = metaeditx.generateManifest(testConfig);
  console.log('   Manifest generated:', manifestContent.length > 0);

  // Test full generation
  console.log('\n3. Testing full asset generation...');
  const results = await metaeditx.generateAll(testConfig);
  
  console.log('   Files generated:', results.files.length);
  console.log('   Content types:', Object.keys(results.content));
  console.log('   Errors:', results.errors.length);

  if (results.errors.length > 0) {
    console.log('   Error details:', results.errors);
  }

  console.log('\n✅ Library test completed!');
  console.log('📁 Check ./test-library-output for generated files');
}

testLibrary().catch(console.error); 