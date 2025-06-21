# MetX

Generate favicons, meta tags, robots.txt, humans.txt, web manifest files, and app store screenshots. Available as both a CLI tool and a Node.js library.

## Features

- ✅ Generate robots.txt with custom rules
- ✅ Generate humans.txt with team information
- ✅ Generate web manifest for PWA
- ✅ Generate meta tags for SEO and social sharing
- ✅ Generate favicon files from source images (PNG, JPG, SVG)
- ✅ Generate favicon link tags
- ✅ Interactive prompts for easy configuration
- ✅ Config file support for automation
- ✅ Zip archive creation
- ✅ Cross-platform compatibility
- ✅ **NEW**: Use as a Node.js library in your applications

## Installation

### CLI Tool
```bash
npm install -g metx
```

### Library
```bash
npm install metx
```

## Usage

### CLI Tool

#### Interactive Mode
```bash
metx --output ./dist
```

#### Config File Mode
```bash
metx --config config.json --output ./dist
```

#### Create Zip Archive
```bash
metx --config config.json --output ./dist --zip
```

### Library

#### Basic Usage

```javascript
const MetX = require('metx');

// Initialize
const metx = new MetX({
  outputDir: './generated-assets'
});

// Configuration object
const config = {
  sharedFields: {
    siteName: "My Website",
    siteUrl: "https://example.com",
    siteDescription: "A fantastic website",
    manifestName: "My App",
    manifestDescription: "A progressive web app"
  },
  faviconData: {
    sourceImage: "./logo.png",
    iconPath: "/icons",
    selectedSizes: {
      "16x16": true,
      "32x32": true,
      "128x128": true
    }
  },
  // ... other configuration sections
};

// Generate all assets
async function generateAssets() {
  const results = await metx.generateAll(config);
  console.log('Generated files:', results.files);
}
```

#### Individual Generators

```javascript
// Generate only robots.txt
const robotsContent = metx.generateRobots(config);

// Generate only meta tags
const metaContent = metx.generateMeta(config);

// Generate only favicons
const faviconContent = await metx.generateFavicons(config, './output');

// Generate only web manifest
const manifestContent = metx.generateManifest(config);

// Generate only humans.txt
const humansContent = metx.generateHumans(config);
```

#### Configuration Validation

```javascript
const validation = metx.validateConfig(config);
if (!validation.isValid) {
  console.error('Configuration errors:', validation.errors);
}
```

## API Reference

### MetX Class

#### Constructor
```javascript
new MetX(options)
```

**Options:**
- `outputDir` (string): Output directory for generated files (default: './output')
- `createZip` (boolean): Whether to create zip archives (default: false)

#### Methods

##### `generateAll(config)`
Generate all assets from configuration.

**Parameters:**
- `config` (Object): Configuration object

**Returns:** Promise<Object>
- `files` (Array): Array of generated file objects
- `content` (Object): Generated content by type
- `errors` (Array): Any errors that occurred

##### `generateRobots(config)`
Generate only robots.txt content.

**Returns:** string

##### `generateHumans(config)`
Generate only humans.txt content.

**Returns:** string

##### `generateManifest(config)`
Generate only web manifest content.

**Returns:** string

##### `generateMeta(config)`
Generate only meta tags HTML content.

**Returns:** string

##### `generateFavicons(config, outputDir)`
Generate favicon files and HTML content.

**Parameters:**
- `config` (Object): Configuration object
- `outputDir` (string): Output directory for favicon files

**Returns:** Promise<string>

##### `validateConfig(config)`
Validate configuration object.

**Returns:** Object
- `isValid` (boolean): Whether configuration is valid
- `errors` (Array): Array of validation errors

## Configuration Schema

```javascript
{
  "sharedFields": {
    "siteName": "string",
    "siteUrl": "string", 
    "siteDescription": "string",
    "manifestName": "string",
    "manifestDescription": "string"
  },
  "faviconData": {
    "sourceImage": "string", // Path to source image
    "iconPath": "string",
    "iconPrefixName": "string",
    "selectedSizes": {
      "16x16": boolean,
      "32x32": boolean,
      // ... other sizes
    }
  },
  "metaData": {
    "title": "string",
    "description": "string",
    "keywords": "string",
    "author": "string",
    // ... other meta fields
  },
  "robotsData": {
    "userAgentGroups": [
      {
        "userAgent": "string",
        "allow": ["string"],
        "disallow": ["string"],
        "crawlDelay": number
      }
    ],
    "sitemap": "string"
  },
  "humansData": {
    "team": [
      {
        "name": "string",
        "role": "string",
        "contact": {
          "email": "string",
          "twitter": "string"
        }
      }
    ],
    "site": {
      "lastUpdate": "string",
      "language": "string",
      "doctype": "string",
      "ide": "string"
    }
  },
  "manifestData": {
    "name": "string",
    "shortName": "string",
    "description": "string",
    "startUrl": "string",
    "display": "string",
    "backgroundColor": "string",
    "themeColor": "string",
    "orientation": "string",
    "scope": "string",
    "icons": [
      {
        "src": "string",
        "sizes": "string",
        "type": "string"
      }
    ]
  }
}
```

## Examples

See the `examples/` directory for complete usage examples:

- `examples/library-usage.js` - Complete library usage example
- `config.example.json` - Example configuration file

## Favicon Generation

The CLI can generate actual favicon files from a source image:

- **Source Image**: Provide a path to a PNG, JPG, or SVG file
- **Multiple Sizes**: Generates favicons in various sizes (16x16, 32x32, 48x48, etc.)
- **Apple Touch Icons**: Creates Apple-specific touch icons
- **Microsoft Tiles**: Generates Windows tile images
- **ICO File**: Creates a favicon.ico file
- **HTML Links**: Generates the corresponding HTML link tags

### Example with Image

```bash
# Interactive mode with image
metx --output ./dist
# Then provide: ./logo.png when prompted for source image

# Config file with image
metx --config config.json --output ./dist
```

### Config Example with Image

```json
{
  "faviconData": {
    "sourceImage": "./logo.png",
    "iconPath": "/icons",
    "iconPrefixName": "icon",
    "selectedSizes": {
      "16x16": true,
      "32x32": true,
      "128x128": true
    }
  }
}
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details. 