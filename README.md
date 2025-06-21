# FaviconX 🎨

A modern, feature-rich Progressive Web App (PWA) for generating favicons, meta tags, robots.txt, humans.txt, web manifest files, and app store screenshots. Built with React, Bootstrap 5, and modern web technologies.

![FaviconX](https://img.shields.io/badge/FaviconX-1.0.0-blue?style=for-the-badge)
![React](https://img.shields.io/badge/React-18.2.0-61DAFB?style=for-the-badge&logo=react)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.2-7952B3?style=for-the-badge&logo=bootstrap)
![PWA](https://img.shields.io/badge/PWA-Ready-5A0FC8?style=for-the-badge&logo=pwa)

## ✨ Features

### 🎯 Core Functionality
- **Favicon Generation**: Generate favicons in multiple sizes for various devices and platforms
- **App Store Screenshots**: Create screenshots for Apple App Store and Google Play Store
- **Meta Tags Generator**: Comprehensive meta tag generation for SEO and social media
- **Robots.txt Generator**: Create robots.txt files with advanced configuration options
- **Humans.txt Generator**: Generate humans.txt files for team and project information
- **Web Manifest Generator**: Create PWA manifest files with all required properties

### 🚀 Advanced Features
- **Advanced Mode**: Toggle between standard and advanced features
- **Multiple Output Formats**: Support for PNG, SVG, and ICO formats
- **PWA Ready**: Installable as a Progressive Web App
- **Responsive Design**: Built with Bootstrap 5 for mobile-first design
- **Offline Support**: Works offline with service worker caching
- **Drag & Drop**: Intuitive file upload with drag and drop support
- **Real-time Preview**: Live preview of generated assets
- **Batch Processing**: Generate multiple assets simultaneously
- **Zip Download**: Download all generated files as a single ZIP archive

### 🎨 Icon Sizes Supported

| Size | Status | Usage |
|------|--------|-------|
| 16×16 | Required | Classic browser favicon |
| 32×32 | Recommended | High-DPI browser tabs |
| 48×48 | Optional | Windows .ico format |
| 64×64 | Optional | Windows 7+ tile icon |
| 57×57 | Legacy | iOS 6 (iPhone 1–3) |
| 72×72 | Legacy | iOS 6 (iPad) |
| 96×96 | Optional | Android 2.3+ launcher |
| 114×114 | Optional | iPhone Retina (iOS 4–6) |
| 120×120 | Recommended | iPhone Retina (iOS 7+) |
| 128×128 | Optional | Chrome Web Store |
| 144×144 | Recommended | Windows 8+ tile |
| 150×150 | Optional | Microsoft Teams/Outlook |
| 152×152 | Recommended | iPad Retina (iOS 7+) |
| 167×167 | Recommended | iPad Pro Retina |
| 180×180 | Required | iOS Safari home screen |
| 192×192 | Required | Android Chrome/PWA |
| 256×256 | Optional | Windows & Linux high-res |
| 384×384 | Optional | Android launcher (high-res) |
| 512×512 | Required | Android splash/PWA install |
| 1024×1024 | Optional | iOS App Store |
| SVG | Required | Scalable vector format |
| ICO | Required | Windows icon format |

### 📱 Screenshot Sizes

#### Apple App Store
- **Required**: iPhone 6.7", iPhone 6.5", iPhone 5.5", iPad Pro 12.9", iPad Pro 11", iPad 10.2"
- **Optional**: Mac, Apple Watch, Apple TV

#### Google Play Store
- **Required**: Phone (1080x1920)
- **Optional**: Tablet 7", Tablet 10", Android TV, Wear OS

## 🛠️ Technologies Used

- **Frontend**: React 18, React Bootstrap 2.9
- **Styling**: Bootstrap 5.3.2, Custom CSS
- **Icons**: Bootstrap Icons 1.11.1
- **File Processing**: JSZip 3.10.1, File Saver 2.0.5
- **Build Tool**: Create React App 5.0.1
- **Code Quality**: ESLint, Prettier
- **Deployment**: GitHub Pages

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm (version 8 or higher)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/faviconx/faviconx.git
   cd faviconx
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm start
   ```

4. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

### Available Scripts

```bash
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject from Create React App
npm run eject

# Lint code
npm run lint

# Fix linting issues
npm run lint:fix

# Format code
npm run format

# Deploy to GitHub Pages
npm run deploy

# Analyze bundle size
npm run analyze
```

## 📖 Usage Guide

### 1. Favicon Generation

1. **Upload Image**: Drag & drop or click to select an image (SVG, JPG, PNG, max 5MB)
2. **Select Sizes**: Choose which icon sizes to generate (required sizes are pre-selected)
3. **Advanced Settings** (optional): Customize icon path and prefix name
4. **Generate**: Click "Generate Favicons" to create and download a ZIP file

### 2. App Store Screenshots

1. **Upload Images**: Upload separate images for Apple and Android platforms
2. **Preview**: See how your images will look on different devices
3. **Generate**: Create all required and optional screenshots automatically

### 3. Meta Tags

1. **Basic Tags**: Fill in essential meta information
2. **Social Media**: Configure Open Graph and Twitter Card tags
3. **Advanced**: Access additional SEO and security tags
4. **Generate**: Copy the generated HTML code

### 4. Robots.txt

1. **Global Settings**: Configure crawl delay and sitemap
2. **User Agents**: Add specific rules for different bots
3. **Directives**: Set Allow/Disallow rules for each user agent
4. **Generate**: Download the robots.txt file

### 5. Humans.txt

1. **Team Section**: Add team member information
2. **Site Section**: Configure site details
3. **Optional Sections**: Add thanks and site purpose
4. **Generate**: Download the humans.txt file

### 6. Web Manifest

1. **Basic Properties**: Set app name, description, and colors
2. **Icons**: Configure PWA icons (auto-generated from favicons)
3. **Advanced**: Set display mode, orientation, and categories
4. **Generate**: Download the manifest.json file

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_NAME=FaviconX
REACT_APP_DESCRIPTION=A modern favicon and meta generator
REACT_APP_VERSION=1.0.0
```

### PWA Configuration

The app is configured as a PWA with:
- Service worker for offline functionality
- Web app manifest for installation
- Responsive design for all devices
- Fast loading with optimized assets

## 🎨 Customization

### Styling

The app uses CSS custom properties for easy theming:

```css
:root {
  --primary-color: #0d6efd;
  --secondary-color: #6c757d;
  --success-color: #198754;
  --warning-color: #ffc107;
  --danger-color: #dc3545;
}
```

### Adding New Icon Sizes

Edit the `iconSizes` array in `src/components/IconsTab.js`:

```javascript
{ 
  size: 'NEW_SIZE', 
  filename: 'NEW_SIZE.png', 
  usage: 'Description of usage', 
  status: 'R' // R=Required, RC=Recommended, O=Optional, L=Legacy
}
```

## 🔒 Security Features

- **Content Security Policy**: Prevents XSS attacks
- **File Validation**: Strict file type and size validation
- **Input Sanitization**: All user inputs are validated and sanitized
- **HTTPS Only**: Secure connections for all external resources
- **No Eval**: Prevents code injection attacks

## 📱 PWA Features

- **Installable**: Can be installed on desktop and mobile devices
- **Offline Support**: Works without internet connection
- **Fast Loading**: Optimized for performance
- **Responsive**: Adapts to all screen sizes
- **App-like Experience**: Native app feel with smooth animations

## 🧪 Testing

```bash
# Run all tests
npm test

# Run tests with coverage
npm test -- --coverage

# Run tests in watch mode
npm test -- --watch
```

## 📦 Building for Production

```bash
# Create optimized production build
npm run build

# Analyze bundle size
npm run analyze

# Deploy to GitHub Pages
npm run deploy
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/AmazingFeature`
3. **Make your changes** and follow the coding standards
4. **Run tests**: `npm test`
5. **Lint your code**: `npm run lint`
6. **Commit your changes**: `git commit -m 'Add some AmazingFeature'`
7. **Push to the branch**: `git push origin feature/AmazingFeature`
8. **Open a Pull Request**

### Development Guidelines

- Follow the existing code style (enforced by ESLint and Prettier)
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure accessibility compliance

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Bootstrap** for the amazing UI framework
- **React team** for the incredible framework
- **Bootstrap Icons** for the beautiful icon set
- **All contributors** and users of this project
- **Open source community** for inspiration and tools

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/faviconx/faviconx/issues)
- **Discussions**: [GitHub Discussions](https://github.com/faviconx/faviconx/discussions)
- **Email**: support@faviconx.dev

## 🔄 Changelog

### Version 1.0.0
- ✨ Initial release with all core features
- 🎨 Modern UI with Bootstrap 5
- 📱 PWA support with offline functionality
- 🔒 Security improvements and validation
- ⚡ Performance optimizations
- ♿ Accessibility enhancements

---

**Made with ❤️ by the FaviconX Team**

[![GitHub stars](https://img.shields.io/github/stars/faviconx/faviconx?style=social)](https://github.com/faviconx/faviconx)
[![GitHub forks](https://img.shields.io/github/forks/faviconx/faviconx?style=social)](https://github.com/faviconx/faviconx)
[![GitHub issues](https://img.shields.io/github/issues/faviconx/faviconx)](https://github.com/faviconx/faviconx/issues) 