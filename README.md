# MetX

A comprehensive web asset generator for creating favicons, meta tags, robots.txt, humans.txt, web manifest files, and app store screenshots. Available as both a React web application and a Node.js CLI/library.

## Features

- 🎨 **Web Application**: Interactive React app with real-time preview
- 🖥️ **CLI Tool**: Command-line interface for automation
- 📚 **Node.js Library**: Programmatic API for integration
- 🖼️ **Favicon Generation**: Create favicons from source images
- 🏷️ **Meta Tags**: SEO and social media optimization
- 🤖 **Robots.txt**: Search engine crawling instructions
- 👥 **Humans.txt**: Information about your team
- 📱 **Web Manifest**: Progressive Web App support
- 📦 **Zip Export**: Package all assets together
- 💾 **Configuration Management**: Save, load, and share configs

## Quick Start

### Web Application
```bash
npm install
npm start
```
Visit `http://localhost:3000` to use the interactive web interface.

### CLI Tool
```bash
# Install globally
npm install -g metx

# Interactive mode
metx --output ./dist

# With config file
metx --config config.json --output ./dist
```

### Library
```bash
npm install metx
```

```javascript
const MetX = require('metx');
const metx = new MetX({ outputDir: './assets' });

const results = await metx.generateAll(config);
```

## Documentation

- [CLI Documentation](./cli/README.md) - Complete CLI and library documentation
- [Web App Guide](./docs/web-app.md) - Using the React interface
- [Configuration Guide](./docs/configuration.md) - Config file format and options

## Project Structure

```
metx/
├── src/                 # React web application
├── cli/                 # CLI tool and library
│   ├── src/            # CLI source code
│   ├── lib/            # Library source code
│   └── examples/       # Usage examples
└── docs/               # Documentation
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details. 