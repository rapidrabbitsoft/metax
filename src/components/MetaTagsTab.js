import { useState, forwardRef, useImperativeHandle } from 'react';
import { Form, Button, Alert, Row, Col, Card, Accordion } from 'react-bootstrap';

const MetaTagsTab = forwardRef(({ advancedMode, faviconData, sharedFields, setSharedFields }, ref) => {
  const [metaData, setMetaData] = useState({
    // Basic Meta Tags
    charset: 'UTF-8',
    viewport: 'width=device-width, initial-scale=1.0',
    xuaCompatible: 'IE=edge',
    description: '',
    keywords: '',
    author: '',
    robots: 'index, follow',
    generator: '',
    
    // Open Graph Tags
    ogTitle: '',
    ogDescription: '',
    ogType: 'website',
    ogUrl: '',
    ogImage: '',
    ogSiteName: '',
    ogLocale: 'en_US',
    
    // Twitter Card Tags
    twitterCard: 'summary_large_image',
    twitterTitle: '',
    twitterDescription: '',
    twitterImage: '',
    twitterSite: '',
    twitterCreator: '',
    
    // Mobile & Web App Tags
    mobileWebAppCapable: 'yes',
    appleMobileWebAppCapable: 'yes',
    appleMobileWebAppStatusBarStyle: 'default',
    appleMobileWebAppTitle: '',
    themeColor: '#ffffff',
    applicationName: '',
    msapplicationTileColor: '#2d89ef',
    msapplicationTileImage: '',
    
    // Security & Privacy Tags
    contentSecurityPolicy: '',
    referrerPolicy: 'no-referrer',
    formatDetection: 'telephone=no',
    
    // SEO & Social Enhancements
    rating: 'general',
    distribution: 'global',
    copyright: '',
    
    // Miscellaneous Tags
    handheldFriendly: 'true',
    viewportFit: 'cover',
    subject: '',
    date: new Date().toISOString().split('T')[0]
  });

  const [customViewport, setCustomViewport] = useState('');
  const [customGenerator, setCustomGenerator] = useState('');
  const [customRobots, setCustomRobots] = useState('');
  const [parseUrl, setParseUrl] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState('');

  const handleInputChange = (field, value) => {
    setMetaData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Update shared fields for copying between components
    if (field === 'description') {
      setSharedFields(prev => ({
        ...prev,
        metaDescription: value
      }));
    }
  };

  const handleViewportChange = (value) => {
    if (value === 'custom') {
      setMetaData(prev => ({
        ...prev,
        viewport: 'custom'
      }));
    } else {
      setMetaData(prev => ({
        ...prev,
        viewport: value
      }));
    }
  };

  const handleCustomViewportChange = (value) => {
    setCustomViewport(value);
    // Keep the viewport as 'custom' while typing, only update the actual value for generation
  };

  const handleGeneratorChange = (value) => {
    if (value === 'custom') {
      setMetaData(prev => ({
        ...prev,
        generator: 'custom'
      }));
    } else {
      setMetaData(prev => ({
        ...prev,
        generator: value
      }));
    }
  };

  const handleCustomGeneratorChange = (value) => {
    setCustomGenerator(value);
    // Keep the generator as 'custom' while typing, only update the actual value for generation
  };

  const handleRobotsChange = (value) => {
    if (value === 'custom') {
      setMetaData(prev => ({
        ...prev,
        robots: 'custom'
      }));
    } else {
      setMetaData(prev => ({
        ...prev,
        robots: value
      }));
    }
  };

  const handleCustomRobotsChange = (value) => {
    setCustomRobots(value);
    // Keep the robots as 'custom' while typing, only update the actual value for generation
  };

  const generateMetaTags = () => {
    let metaTags = '';
    
    // Basic Meta Tags
    metaTags += `<!-- Basic Meta Tags -->\n`;
    metaTags += `<meta charset="${metaData.charset}">\n`;
    
    // Handle custom viewport
    const viewportValue = metaData.viewport === 'custom' ? customViewport : metaData.viewport;
    metaTags += `<meta name="viewport" content="${viewportValue}">\n`;
    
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
    
    // Handle custom robots
    const robotsValue = metaData.robots === 'custom' ? customRobots : metaData.robots;
    if (robotsValue) {
      metaTags += `<meta name="robots" content="${robotsValue}">\n`;
    }
    
    // Handle custom generator
    const generatorValue = metaData.generator === 'custom' ? customGenerator : metaData.generator;
    if (generatorValue) {
      metaTags += `<meta name="generator" content="${generatorValue}">\n`;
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
    
    // Mobile & Web App Tags
    if (advancedMode) {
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
    
    // Security & Privacy Tags
    if (advancedMode && (metaData.contentSecurityPolicy || metaData.referrerPolicy || metaData.formatDetection)) {
      metaTags += `\n<!-- Security & Privacy Tags -->\n`;
      if (metaData.contentSecurityPolicy) {
        metaTags += `<meta http-equiv="Content-Security-Policy" content="${metaData.contentSecurityPolicy}">\n`;
      }
      if (metaData.referrerPolicy) {
        metaTags += `<meta http-equiv="Referrer-Policy" content="${metaData.referrerPolicy}">\n`;
      }
      if (metaData.formatDetection) {
        metaTags += `<meta name="format-detection" content="${metaData.formatDetection}">\n`;
      }
    }
    
    // SEO & Social Enhancements
    if (advancedMode && (metaData.rating || metaData.distribution || metaData.copyright)) {
      metaTags += `\n<!-- SEO & Social Enhancements -->\n`;
      if (metaData.rating) {
        metaTags += `<meta name="rating" content="${metaData.rating}">\n`;
      }
      if (metaData.distribution) {
        metaTags += `<meta name="distribution" content="${metaData.distribution}">\n`;
      }
      if (metaData.copyright) {
        metaTags += `<meta name="copyright" content="${metaData.copyright}">\n`;
      }
    }
    
    // Miscellaneous Tags
    if (advancedMode && (metaData.handheldFriendly || metaData.viewportFit || metaData.subject || metaData.date)) {
      metaTags += `\n<!-- Miscellaneous Tags -->\n`;
      if (metaData.handheldFriendly) {
        metaTags += `<meta name="HandheldFriendly" content="${metaData.handheldFriendly}">\n`;
      }
      if (metaData.viewportFit) {
        metaTags += `<meta name="viewport-fit" content="${metaData.viewportFit}">\n`;
      }
      if (metaData.subject) {
        metaTags += `<meta name="subject" content="${metaData.subject}">\n`;
      }
      if (metaData.date) {
        metaTags += `<meta name="date" content="${metaData.date}">\n`;
      }
    }
    
    // Download the file
    const blob = new Blob([metaTags], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'meta-tags.html';
    a.click();
    URL.revokeObjectURL(url);
  };

  const parseMetaTagsFromUrl = async () => {
    if (!parseUrl.trim()) {
      setParseError('Please enter a URL');
      return;
    }

    setIsParsing(true);
    setParseError('');

    try {
      // Use a CORS proxy to avoid CORS issues
      const proxyUrl = `https://api.allorigins.win/get?url=${encodeURIComponent(parseUrl)}`;
      const response = await fetch(proxyUrl);
      const data = await response.json();
      
      if (!data.contents) {
        throw new Error('Could not fetch the webpage');
      }

      // Create a temporary DOM element to parse the HTML
      const parser = new DOMParser();
      const doc = parser.parseFromString(data.contents, 'text/html');
      
      // Parse meta tags
      const metaTags = doc.querySelectorAll('meta');
      const parsedData = {};

      metaTags.forEach(meta => {
        const name = meta.getAttribute('name') || meta.getAttribute('property');
        const content = meta.getAttribute('content');
        
        if (name && content) {
          // Map meta tag names to our form fields
          switch (name.toLowerCase()) {
            case 'description':
              parsedData.description = content;
              break;
            case 'keywords':
              parsedData.keywords = content;
              break;
            case 'author':
              parsedData.author = content;
              break;
            case 'robots':
              parsedData.robots = content;
              break;
            case 'generator':
              parsedData.generator = content;
              break;
            case 'viewport':
              parsedData.viewport = content;
              break;
            case 'og:title':
              parsedData.ogTitle = content;
              break;
            case 'og:description':
              parsedData.ogDescription = content;
              break;
            case 'og:type':
              parsedData.ogType = content;
              break;
            case 'og:url':
              parsedData.ogUrl = content;
              break;
            case 'og:image':
              parsedData.ogImage = content;
              break;
            case 'og:site_name':
              parsedData.ogSiteName = content;
              break;
            case 'og:locale':
              parsedData.ogLocale = content;
              break;
            case 'twitter:card':
              parsedData.twitterCard = content;
              break;
            case 'twitter:title':
              parsedData.twitterTitle = content;
              break;
            case 'twitter:description':
              parsedData.twitterDescription = content;
              break;
            case 'twitter:image':
              parsedData.twitterImage = content;
              break;
            case 'twitter:site':
              parsedData.twitterSite = content;
              break;
            case 'twitter:creator':
              parsedData.twitterCreator = content;
              break;
            case 'mobile-web-app-capable':
              parsedData.mobileWebAppCapable = content;
              break;
            case 'apple-mobile-web-app-capable':
              parsedData.appleMobileWebAppCapable = content;
              break;
            case 'apple-mobile-web-app-status-bar-style':
              parsedData.appleMobileWebAppStatusBarStyle = content;
              break;
            case 'apple-mobile-web-app-title':
              parsedData.appleMobileWebAppTitle = content;
              break;
            case 'theme-color':
              parsedData.themeColor = content;
              break;
            case 'application-name':
              parsedData.applicationName = content;
              break;
            case 'msapplication-tilecolor':
              parsedData.msapplicationTileColor = content;
              break;
            case 'msapplication-tileimage':
              parsedData.msapplicationTileImage = content;
              break;
            case 'content-security-policy':
              parsedData.contentSecurityPolicy = content;
              break;
            case 'referrer-policy':
              parsedData.referrerPolicy = content;
              break;
            case 'format-detection':
              parsedData.formatDetection = content;
              break;
            case 'rating':
              parsedData.rating = content;
              break;
            case 'distribution':
              parsedData.distribution = content;
              break;
            case 'copyright':
              parsedData.copyright = content;
              break;
            case 'handheldfriendly':
              parsedData.handheldFriendly = content;
              break;
            case 'viewport-fit':
              parsedData.viewportFit = content;
              break;
            case 'subject':
              parsedData.subject = content;
              break;
          }
        }
      });

      // Update the form with parsed data
      setMetaData(prev => ({
        ...prev,
        ...parsedData
      }));

      // Update shared fields if description was parsed
      if (parsedData.description) {
        setSharedFields(prev => ({
          ...prev,
          metaDescription: parsedData.description
        }));
      }

      setParseError('');
    } catch (error) {
      setParseError(`Error parsing URL: ${error.message}`);
    } finally {
      setIsParsing(false);
    }
  };

  useImperativeHandle(ref, () => ({
    getFilesForDownload: () => {
      let metaTags = '';
      
      // Basic Meta Tags
      metaTags += `<!-- Basic Meta Tags -->\n`;
      metaTags += `<meta charset="${metaData.charset}">\n`;
      
      // Handle custom viewport
      const viewportValue = metaData.viewport === 'custom' ? customViewport : metaData.viewport;
      metaTags += `<meta name="viewport" content="${viewportValue}">\n`;
      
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
      
      // Handle custom robots
      const robotsValue = metaData.robots === 'custom' ? customRobots : metaData.robots;
      if (robotsValue) {
        metaTags += `<meta name="robots" content="${robotsValue}">\n`;
      }
      
      // Handle custom generator
      const generatorValue = metaData.generator === 'custom' ? customGenerator : metaData.generator;
      if (generatorValue) {
        metaTags += `<meta name="generator" content="${generatorValue}">\n`;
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
      
      // Mobile & Web App Tags
      if (advancedMode) {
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
      
      // Security & Privacy Tags
      if (advancedMode && (metaData.contentSecurityPolicy || metaData.referrerPolicy || metaData.formatDetection)) {
        metaTags += `\n<!-- Security & Privacy Tags -->\n`;
        if (metaData.contentSecurityPolicy) {
          metaTags += `<meta http-equiv="Content-Security-Policy" content="${metaData.contentSecurityPolicy}">\n`;
        }
        if (metaData.referrerPolicy) {
          metaTags += `<meta http-equiv="Referrer-Policy" content="${metaData.referrerPolicy}">\n`;
        }
        if (metaData.formatDetection) {
          metaTags += `<meta name="format-detection" content="${metaData.formatDetection}">\n`;
        }
      }
      
      // SEO & Social Enhancements
      if (advancedMode && (metaData.rating || metaData.distribution || metaData.copyright)) {
        metaTags += `\n<!-- SEO & Social Enhancements -->\n`;
        if (metaData.rating) {
          metaTags += `<meta name="rating" content="${metaData.rating}">\n`;
        }
        if (metaData.distribution) {
          metaTags += `<meta name="distribution" content="${metaData.distribution}">\n`;
        }
        if (metaData.copyright) {
          metaTags += `<meta name="copyright" content="${metaData.copyright}">\n`;
        }
      }
      
      // Miscellaneous Tags
      if (advancedMode && (metaData.handheldFriendly || metaData.viewportFit || metaData.subject || metaData.date)) {
        metaTags += `\n<!-- Miscellaneous Tags -->\n`;
        if (metaData.handheldFriendly) {
          metaTags += `<meta name="HandheldFriendly" content="${metaData.handheldFriendly}">\n`;
        }
        if (metaData.viewportFit) {
          metaTags += `<meta name="viewport-fit" content="${metaData.viewportFit}">\n`;
        }
        if (metaData.subject) {
          metaTags += `<meta name="subject" content="${metaData.subject}">\n`;
        }
        if (metaData.date) {
          metaTags += `<meta name="date" content="${metaData.date}">\n`;
        }
      }
      
      return [
        {
          name: 'meta-tags.html',
          content: new Blob([metaTags], { type: 'text/html' })
        }
      ];
    }
  }));

  return (
    <div className="tab-content">
      <h3>Generate Meta Tags</h3>
      <Alert variant="info">
        Create comprehensive HTML meta tags for SEO, social media, and mobile optimization.
        {advancedMode && " Advanced features are enabled."}
      </Alert>
      
      {/* URL Parser Section */}
      <div className="mb-4">
        <Card className="border" style={{ boxShadow: 'none' }}>
          <Card.Header className="bg-light">
            <strong>🔗 Parse Meta Tags from URL</strong>
          </Card.Header>
          <Card.Body>
            <Row className="d-flex align-items-start">
              <Col md={9}>
                <Form.Group>
                  <Form.Label>Website URL</Form.Label>
                  <Form.Control
                    type="url"
                    value={parseUrl}
                    onChange={(e) => setParseUrl(e.target.value)}
                    placeholder="https://example.com"
                    disabled={isParsing}
                  />
                  <Form.Text className="text-muted">
                    Enter a URL to automatically parse existing meta tags into the form below
                  </Form.Text>
                </Form.Group>
              </Col>
              <Col md={3}>
                <Button 
                  variant="outline-primary" 
                  onClick={parseMetaTagsFromUrl}
                  disabled={isParsing || !parseUrl.trim()}
                  className="w-100"
                  style={{ marginTop: '32px' }}
                >
                  {isParsing ? 'Searching...' : 'Search for meta tags'}
                </Button>
              </Col>
            </Row>
            {parseError && (
              <Alert variant="danger" className="mt-2">
                {parseError}
              </Alert>
            )}
          </Card.Body>
        </Card>
      </div>
      
      <Form>
        <Accordion defaultActiveKey="basic">
          {/* Basic Meta Tags - Always Visible */}
          <Accordion.Item eventKey="basic">
            <Accordion.Header>
              <strong>🧠 Basic Meta Tags</strong>
            </Accordion.Header>
            <Accordion.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Character Encoding</Form.Label>
                    <Form.Select
                      value={metaData.charset}
                      onChange={(e) => handleInputChange('charset', e.target.value)}
                    >
                      <option value="UTF-8">UTF-8 (Unicode)</option>
                      <option value="UTF-16">UTF-16 (Unicode)</option>
                      <option value="UTF-32">UTF-32 (Unicode)</option>
                      <option value="ISO-8859-1">ISO-8859-1 (Latin-1)</option>
                      <option value="ISO-8859-2">ISO-8859-2 (Latin-2)</option>
                      <option value="ISO-8859-3">ISO-8859-3 (Latin-3)</option>
                      <option value="ISO-8859-4">ISO-8859-4 (Latin-4)</option>
                      <option value="ISO-8859-5">ISO-8859-5 (Cyrillic)</option>
                      <option value="ISO-8859-6">ISO-8859-6 (Arabic)</option>
                      <option value="ISO-8859-7">ISO-8859-7 (Greek)</option>
                      <option value="ISO-8859-8">ISO-8859-8 (Hebrew)</option>
                      <option value="ISO-8859-9">ISO-8859-9 (Latin-5)</option>
                      <option value="ISO-8859-10">ISO-8859-10 (Latin-6)</option>
                      <option value="ISO-8859-13">ISO-8859-13 (Latin-7)</option>
                      <option value="ISO-8859-14">ISO-8859-14 (Latin-8)</option>
                      <option value="ISO-8859-15">ISO-8859-15 (Latin-9)</option>
                      <option value="ISO-8859-16">ISO-8859-16 (Latin-10)</option>
                      <option value="Windows-1250">Windows-1250 (Central European)</option>
                      <option value="Windows-1251">Windows-1251 (Cyrillic)</option>
                      <option value="Windows-1252">Windows-1252 (Western European)</option>
                      <option value="Windows-1253">Windows-1253 (Greek)</option>
                      <option value="Windows-1254">Windows-1254 (Turkish)</option>
                      <option value="Windows-1255">Windows-1255 (Hebrew)</option>
                      <option value="Windows-1256">Windows-1256 (Arabic)</option>
                      <option value="Windows-1257">Windows-1257 (Baltic)</option>
                      <option value="Windows-1258">Windows-1258 (Vietnamese)</option>
                      <option value="Shift_JIS">Shift_JIS (Japanese)</option>
                      <option value="EUC-JP">EUC-JP (Japanese)</option>
                      <option value="ISO-2022-JP">ISO-2022-JP (Japanese)</option>
                      <option value="GB2312">GB2312 (Simplified Chinese)</option>
                      <option value="GBK">GBK (Simplified Chinese)</option>
                      <option value="GB18030">GB18030 (Chinese)</option>
                      <option value="Big5">Big5 (Traditional Chinese)</option>
                      <option value="EUC-KR">EUC-KR (Korean)</option>
                      <option value="ISO-2022-KR">ISO-2022-KR (Korean)</option>
                      <option value="TIS-620">TIS-620 (Thai)</option>
                      <option value="KOI8-R">KOI8-R (Russian)</option>
                      <option value="KOI8-U">KOI8-U (Ukrainian)</option>
                      <option value="MacRoman">MacRoman (Mac OS)</option>
                      <option value="MacCyrillic">MacCyrillic (Mac OS)</option>
                      <option value="MacGreek">MacGreek (Mac OS)</option>
                      <option value="MacTurkish">MacTurkish (Mac OS)</option>
                      <option value="MacIcelandic">MacIcelandic (Mac OS)</option>
                      <option value="MacCentralEuropean">MacCentralEuropean (Mac OS)</option>
                      <option value="MacCroatian">MacCroatian (Mac OS)</option>
                      <option value="MacRomanian">MacRomanian (Mac OS)</option>
                      <option value="MacHebrew">MacHebrew (Mac OS)</option>
                      <option value="MacArabic">MacArabic (Mac OS)</option>
                      <option value="MacThai">MacThai (Mac OS)</option>
                      <option value="MacUkrainian">MacUkrainian (Mac OS)</option>
                      <option value="MacFarsi">MacFarsi (Mac OS)</option>
                      <option value="MacGaelic">MacGaelic (Mac OS)</option>
                      <option value="MacIcelandic">MacIcelandic (Mac OS)</option>
                      <option value="MacInuit">MacInuit (Mac OS)</option>
                      <option value="MacRomanian">MacRomanian (Mac OS)</option>
                      <option value="MacTurkish">MacTurkish (Mac OS)</option>
                      <option value="MacUkrainian">MacUkrainian (Mac OS)</option>
                      <option value="ASCII">ASCII (7-bit)</option>
                      <option value="US-ASCII">US-ASCII (7-bit)</option>
                    </Form.Select>
                    <Form.Text className="text-muted">Declares character encoding</Form.Text>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Viewport</Form.Label>
                    <Form.Select
                      value={metaData.viewport}
                      onChange={(e) => handleViewportChange(e.target.value)}
                    >
                      <option value="width=device-width, initial-scale=1.0">Responsive (width=device-width, initial-scale=1.0)</option>
                      <option value="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">Fixed Scale (no zoom)</option>
                      <option value="width=device-width, initial-scale=1.0, minimum-scale=1.0, maximum-scale=5.0">Zoomable (1x-5x)</option>
                      <option value="width=1024">Desktop Fixed (1024px)</option>
                      <option value="width=1200">Large Desktop (1200px)</option>
                      <option value="width=768">Tablet Fixed (768px)</option>
                      <option value="width=320">Mobile Fixed (320px)</option>
                      <option value="width=device-width, initial-scale=1.0, viewport-fit=cover">iPhone X Safe (with notch)</option>
                      <option value="width=device-width, initial-scale=1.0, shrink-to-fit=no">No Shrink (iOS Safari)</option>
                      <option value="width=device-width, initial-scale=1.0, height=device-height">Full Height</option>
                      <option value="custom">Custom...</option>
                    </Form.Select>
                    <Form.Text className="text-muted">Controls layout on mobile devices</Form.Text>
                    {metaData.viewport === 'custom' && (
                      <Form.Control
                        type="text"
                        className="mt-2"
                        value={customViewport}
                        onChange={(e) => handleCustomViewportChange(e.target.value)}
                        placeholder="Enter custom viewport value"
                      />
                    )}
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>X-UA-Compatible</Form.Label>
                    <Form.Select
                      value={metaData.xuaCompatible}
                      onChange={(e) => handleInputChange('xuaCompatible', e.target.value)}
                    >
                      <option value="IE=edge">IE=edge (Latest IE engine)</option>
                      <option value="IE=11">IE=11 (Internet Explorer 11)</option>
                      <option value="IE=10">IE=10 (Internet Explorer 10)</option>
                      <option value="IE=9">IE=9 (Internet Explorer 9)</option>
                      <option value="IE=8">IE=8 (Internet Explorer 8)</option>
                      <option value="IE=7">IE=7 (Internet Explorer 7)</option>
                      <option value="IE=5">IE=5 (Internet Explorer 5)</option>
                      <option value="IE=EmulateIE11">IE=EmulateIE11 (Emulate IE11)</option>
                      <option value="IE=EmulateIE10">IE=EmulateIE10 (Emulate IE10)</option>
                      <option value="IE=EmulateIE9">IE=EmulateIE9 (Emulate IE9)</option>
                      <option value="IE=EmulateIE8">IE=EmulateIE8 (Emulate IE8)</option>
                      <option value="IE=EmulateIE7">IE=EmulateIE7 (Emulate IE7)</option>
                      <option value="IE=EmulateIE5">IE=EmulateIE5 (Emulate IE5)</option>
                      <option value="IE=5.5">IE=5.5 (Internet Explorer 5.5)</option>
                      <option value="IE=EmulateIE5.5">IE=EmulateIE5.5 (Emulate IE5.5)</option>
                      <option value="chrome=1">chrome=1 (Enable Chrome Frame)</option>
                      <option value="chrome=IE8">chrome=IE8 (Chrome Frame with IE8 fallback)</option>
                      <option value="chrome=IE9">chrome=IE9 (Chrome Frame with IE9 fallback)</option>
                      <option value="chrome=IE10">chrome=IE10 (Chrome Frame with IE10 fallback)</option>
                      <option value="chrome=IE11">chrome=IE11 (Chrome Frame with IE11 fallback)</option>
                    </Form.Select>
                    <Form.Text className="text-muted">Tells IE to use specific rendering engine</Form.Text>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Robots</Form.Label>
                    <Form.Select
                      value={metaData.robots}
                      onChange={(e) => handleRobotsChange(e.target.value)}
                    >
                      <option value="index, follow">index, follow (Default - Allow indexing and following)</option>
                      <option value="noindex, nofollow">noindex, nofollow (Block indexing and following)</option>
                      <option value="index, nofollow">index, nofollow (Allow indexing, block following)</option>
                      <option value="noindex, follow">noindex, follow (Block indexing, allow following)</option>
                      <option value="noindex">noindex (Block indexing only)</option>
                      <option value="nofollow">nofollow (Block following only)</option>
                      <option value="none">none (Same as noindex, nofollow)</option>
                      <option value="noarchive">noarchive (Don&apos;t cache this page)</option>
                      <option value="nosnippet">nosnippet (Don&apos;t show snippet in search results)</option>
                      <option value="noimageindex">noimageindex (Don&apos;t index images on this page)</option>
                      <option value="notranslate">notranslate (Don&apos;t offer translation)</option>
                      <option value="noindex, noarchive">noindex, noarchive (Block indexing and caching)</option>
                      <option value="noindex, nosnippet">noindex, nosnippet (Block indexing and snippets)</option>
                      <option value="nofollow, noarchive">nofollow, noarchive (Block following and caching)</option>
                      <option value="index, follow, max-snippet:-1">index, follow, max-snippet:-1 (Allow full snippets)</option>
                      <option value="index, follow, max-image-preview:large">index, follow, max-image-preview:large (Large image previews)</option>
                      <option value="index, follow, max-video-preview:-1">index, follow, max-video-preview:-1 (Full video previews)</option>
                      <option value="all">all (Allow everything - same as index, follow)</option>
                      <option value="custom">Custom...</option>
                    </Form.Select>
                    <Form.Text className="text-muted">Controls search engine indexing and crawling</Form.Text>
                    {metaData.robots === 'custom' && (
                      <Form.Control
                        type="text"
                        className="mt-2"
                        value={customRobots}
                        onChange={(e) => handleCustomRobotsChange(e.target.value)}
                        placeholder="Enter custom robots value"
                      />
                    )}
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={12}>
                  <Form.Group className="mb-3">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <Form.Label className="mb-0">Description</Form.Label>
                      <Button
                        variant="link"
                        size="sm"
                        className="p-0 text-muted"
                        onClick={() => {
                          const manifestDescription = sharedFields.manifestDescription;
                          if (manifestDescription) {
                            handleInputChange('description', manifestDescription);
                          }
                        }}
                        disabled={!sharedFields.manifestDescription}
                        style={{ minWidth: '40px', flexShrink: 0 }}
                        title={sharedFields.manifestDescription ? "Copy description from the Web Manifest section" : "No description in Web Manifest section"}
                      >
                        <i className="bi bi-copy"></i>
                      </Button>
                    </div>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={metaData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="Page summary for search engines and social previews"
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Keywords</Form.Label>
                    <Form.Control
                      type="text"
                      value={metaData.keywords}
                      onChange={(e) => handleInputChange('keywords', e.target.value)}
                      placeholder="HTML, meta tags, SEO"
                    />
                    <Form.Text className="text-muted">Largely ignored by modern search engines</Form.Text>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Author</Form.Label>
                    <Form.Control
                      type="text"
                      value={metaData.author}
                      onChange={(e) => handleInputChange('author', e.target.value)}
                      placeholder="Your Name"
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>Generator</Form.Label>
                <Form.Select
                  value={metaData.generator}
                  onChange={(e) => handleGeneratorChange(e.target.value)}
                >
                  <option value=""></option>
                  <option value="WordPress 6.4">WordPress 6.4</option>
                  <option value="WordPress 6.3">WordPress 6.3</option>
                  <option value="WordPress 6.2">WordPress 6.2</option>
                  <option value="WordPress 6.1">WordPress 6.1</option>
                  <option value="WordPress 6.0">WordPress 6.0</option>
                  <option value="WordPress 5.9">WordPress 5.9</option>
                  <option value="Drupal 10">Drupal 10</option>
                  <option value="Drupal 9">Drupal 9</option>
                  <option value="Drupal 8">Drupal 8</option>
                  <option value="Joomla 4.4">Joomla 4.4</option>
                  <option value="Joomla 4.3">Joomla 4.3</option>
                  <option value="Joomla 4.2">Joomla 4.2</option>
                  <option value="Joomla 3.10">Joomla 3.10</option>
                  <option value="Shopify">Shopify</option>
                  <option value="WooCommerce">WooCommerce</option>
                  <option value="Magento 2.4">Magento 2.4</option>
                  <option value="Magento 2.3">Magento 2.3</option>
                  <option value="Squarespace">Squarespace</option>
                  <option value="Wix">Wix</option>
                  <option value="Webflow">Webflow</option>
                  <option value="Ghost 5.0">Ghost 5.0</option>
                  <option value="Ghost 4.0">Ghost 4.0</option>
                  <option value="Hugo">Hugo</option>
                  <option value="Jekyll">Jekyll</option>
                  <option value="Next.js 14">Next.js 14</option>
                  <option value="Next.js 13">Next.js 13</option>
                  <option value="Next.js 12">Next.js 12</option>
                  <option value="Gatsby 5">Gatsby 5</option>
                  <option value="Gatsby 4">Gatsby 4</option>
                  <option value="Nuxt.js 3">Nuxt.js 3</option>
                  <option value="Nuxt.js 2">Nuxt.js 2</option>
                  <option value="React 18">React 18</option>
                  <option value="React 17">React 17</option>
                  <option value="Vue.js 3">Vue.js 3</option>
                  <option value="Vue.js 2">Vue.js 2</option>
                  <option value="Angular 17">Angular 17</option>
                  <option value="Angular 16">Angular 16</option>
                  <option value="Angular 15">Angular 15</option>
                  <option value="Laravel 10">Laravel 10</option>
                  <option value="Laravel 9">Laravel 9</option>
                  <option value="Laravel 8">Laravel 8</option>
                  <option value="Django 4.2">Django 4.2</option>
                  <option value="Django 4.1">Django 4.1</option>
                  <option value="Django 4.0">Django 4.0</option>
                  <option value="Flask">Flask</option>
                  <option value="Express.js">Express.js</option>
                  <option value="Ruby on Rails 7">Ruby on Rails 7</option>
                  <option value="Ruby on Rails 6">Ruby on Rails 6</option>
                  <option value="ASP.NET Core 8">ASP.NET Core 8</option>
                  <option value="ASP.NET Core 7">ASP.NET Core 7</option>
                  <option value="ASP.NET Core 6">ASP.NET Core 6</option>
                  <option value="ASP.NET 4.8">ASP.NET 4.8</option>
                  <option value="Spring Boot 3">Spring Boot 3</option>
                  <option value="Spring Boot 2">Spring Boot 2</option>
                  <option value="Symfony 6">Symfony 6</option>
                  <option value="Symfony 5">Symfony 5</option>
                  <option value="CodeIgniter 4">CodeIgniter 4</option>
                  <option value="CodeIgniter 3">CodeIgniter 3</option>
                  <option value="Yii 2">Yii 2</option>
                  <option value="CakePHP 4">CakePHP 4</option>
                  <option value="CakePHP 3">CakePHP 3</option>
                  <option value="Zend Framework 3">Zend Framework 3</option>
                  <option value="Laminas">Laminas</option>
                  <option value="Slim Framework">Slim Framework</option>
                  <option value="FastAPI">FastAPI</option>
                  <option value="Fastify">Fastify</option>
                  <option value="Koa.js">Koa.js</option>
                  <option value="AdonisJS">AdonisJS</option>
                  <option value="NestJS">NestJS</option>
                  <option value="Strapi">Strapi</option>
                  <option value="Directus">Directus</option>
                  <option value="Sanity">Sanity</option>
                  <option value="Contentful">Contentful</option>
                  <option value="Prismic">Prismic</option>
                  <option value="Storyblok">Storyblok</option>
                  <option value="ButterCMS">ButterCMS</option>
                  <option value="Kentico">Kentico</option>
                  <option value="Sitecore">Sitecore</option>
                  <option value="Adobe Experience Manager">Adobe Experience Manager</option>
                  <option value="Drupal Commerce">Drupal Commerce</option>
                  <option value="PrestaShop">PrestaShop</option>
                  <option value="OpenCart">OpenCart</option>
                  <option value="osCommerce">osCommerce</option>
                  <option value="Zen Cart">Zen Cart</option>
                  <option value="BigCommerce">BigCommerce</option>
                  <option value="Volusion">Volusion</option>
                  <option value="3dcart">3dcart</option>
                  <option value="custom">Custom...</option>
                </Form.Select>
                <Form.Text className="text-muted">Tool used to generate the page</Form.Text>
                {metaData.generator === 'custom' && (
                  <Form.Control
                    type="text"
                    className="mt-2"
                    value={customGenerator}
                    onChange={(e) => handleCustomGeneratorChange(e.target.value)}
                    placeholder="Enter custom generator name"
                  />
                )}
              </Form.Group>
            </Accordion.Body>
          </Accordion.Item>

          {/* Open Graph Tags - Always Visible */}
          <Accordion.Item eventKey="opengraph">
            <Accordion.Header>
              <strong>🌐 Open Graph Tags (Facebook & others)</strong>
            </Accordion.Header>
            <Accordion.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>OG Title</Form.Label>
                    <Form.Control
                      type="text"
                      value={metaData.ogTitle}
                      onChange={(e) => handleInputChange('ogTitle', e.target.value)}
                      placeholder="Page Title"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>OG Type</Form.Label>
                    <Form.Select
                      value={metaData.ogType}
                      onChange={(e) => handleInputChange('ogType', e.target.value)}
                    >
                      <option value="website">website</option>
                      <option value="article">article</option>
                      <option value="book">book</option>
                      <option value="profile">profile</option>
                      <option value="music.song">music.song</option>
                      <option value="music.album">music.album</option>
                      <option value="video.movie">video.movie</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>OG URL</Form.Label>
                    <Form.Control
                      type="url"
                      value={metaData.ogUrl}
                      onChange={(e) => handleInputChange('ogUrl', e.target.value)}
                      placeholder="https://example.com"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>OG Image</Form.Label>
                    <Form.Control
                      type="url"
                      value={metaData.ogImage}
                      onChange={(e) => handleInputChange('ogImage', e.target.value)}
                      placeholder="https://example.com/image.jpg"
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>OG Site Name</Form.Label>
                    <Form.Control
                      type="text"
                      value={metaData.ogSiteName}
                      onChange={(e) => handleInputChange('ogSiteName', e.target.value)}
                      placeholder="Site Name"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>OG Locale</Form.Label>
                    <Form.Select
                      value={metaData.ogLocale}
                      onChange={(e) => handleInputChange('ogLocale', e.target.value)}
                    >
                      <option value="en_US">English (US)</option>
                      <option value="en_GB">English (UK)</option>
                      <option value="fr_FR">French (France)</option>
                      <option value="de_DE">German (Germany)</option>
                      <option value="es_ES">Spanish (Spain)</option>
                      <option value="it_IT">Italian (Italy)</option>
                      <option value="pt_BR">Portuguese (Brazil)</option>
                      <option value="pt_PT">Portuguese (Portugal)</option>
                      <option value="ru_RU">Russian (Russia)</option>
                      <option value="zh_CN">Chinese (Simplified)</option>
                      <option value="zh_TW">Chinese (Traditional)</option>
                      <option value="ja_JP">Japanese (Japan)</option>
                      <option value="ko_KR">Korean (Korea)</option>
                      <option value="ar_AR">Arabic</option>
                      <option value="tr_TR">Turkish (Turkey)</option>
                      <option value="nl_NL">Dutch (Netherlands)</option>
                      <option value="sv_SE">Swedish (Sweden)</option>
                      <option value="da_DK">Danish (Denmark)</option>
                      <option value="fi_FI">Finnish (Finland)</option>
                      <option value="no_NO">Norwegian (Norway)</option>
                      <option value="pl_PL">Polish (Poland)</option>
                      <option value="cs_CZ">Czech (Czech Republic)</option>
                      <option value="el_GR">Greek (Greece)</option>
                      <option value="he_IL">Hebrew (Israel)</option>
                      <option value="th_TH">Thai (Thailand)</option>
                      <option value="id_ID">Indonesian (Indonesia)</option>
                      <option value="hi_IN">Hindi (India)</option>
                      <option value="vi_VN">Vietnamese (Vietnam)</option>
                      <option value="custom">Custom...</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
              </Row>
              <Form.Group className="mb-3">
                <Form.Label>OG Description</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={3}
                  value={metaData.ogDescription}
                  onChange={(e) => handleInputChange('ogDescription', e.target.value)}
                  placeholder="Page description for social media"
                />
              </Form.Group>
            </Accordion.Body>
          </Accordion.Item>

          {/* Twitter Card Tags - Always Visible */}
          <Accordion.Item eventKey="twitter">
            <Accordion.Header>
              <strong>🐦 Twitter Card Tags</strong>
            </Accordion.Header>
            <Accordion.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Twitter Card Type</Form.Label>
                    <Form.Select
                      value={metaData.twitterCard}
                      onChange={(e) => handleInputChange('twitterCard', e.target.value)}
                    >
                      <option value="summary">summary</option>
                      <option value="summary_large_image">summary_large_image</option>
                      <option value="app">app</option>
                      <option value="player">player</option>
                    </Form.Select>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Twitter Site</Form.Label>
                    <Form.Control
                      type="text"
                      value={metaData.twitterSite}
                      onChange={(e) => handleInputChange('twitterSite', e.target.value)}
                      placeholder="@yoursite"
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Twitter Creator</Form.Label>
                    <Form.Control
                      type="text"
                      value={metaData.twitterCreator}
                      onChange={(e) => handleInputChange('twitterCreator', e.target.value)}
                      placeholder="@creator"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Twitter Image</Form.Label>
                    <Form.Control
                      type="url"
                      value={metaData.twitterImage}
                      onChange={(e) => handleInputChange('twitterImage', e.target.value)}
                      placeholder="https://example.com/image.jpg"
                    />
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Twitter Title</Form.Label>
                    <Form.Control
                      type="text"
                      value={metaData.twitterTitle}
                      onChange={(e) => handleInputChange('twitterTitle', e.target.value)}
                      placeholder="Title for Twitter"
                    />
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Twitter Description</Form.Label>
                    <Form.Control
                      type="text"
                      value={metaData.twitterDescription}
                      onChange={(e) => handleInputChange('twitterDescription', e.target.value)}
                      placeholder="Description for Twitter"
                    />
                  </Form.Group>
                </Col>
              </Row>
            </Accordion.Body>
          </Accordion.Item>

          {/* Advanced Options - Only visible when advanced mode is enabled */}
          {advancedMode && (
            <>
              {/* Mobile & Web App Tags */}
              <Accordion.Item eventKey="mobile">
                <Accordion.Header>
                  <strong>📱 Mobile & Web App Tags (PWA, iOS, Android)</strong>
                </Accordion.Header>
                <Accordion.Body>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Check
                          type="checkbox"
                          id="mobile-web-app-capable"
                          label="Mobile Web App Capable"
                          checked={metaData.mobileWebAppCapable === 'yes'}
                          onChange={e => handleInputChange('mobileWebAppCapable', e.target.checked ? 'yes' : 'no')}
                        />
                        <Form.Text className="text-muted">Chrome on Android fullscreen</Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Check
                          type="checkbox"
                          id="apple-mobile-web-app-capable"
                          label="Apple Mobile Web App Capable"
                          checked={metaData.appleMobileWebAppCapable === 'yes'}
                          onChange={e => handleInputChange('appleMobileWebAppCapable', e.target.checked ? 'yes' : 'no')}
                        />
                        <Form.Text className="text-muted">iOS home screen app</Form.Text>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Apple Status Bar Style</Form.Label>
                        <Form.Select
                          value={metaData.appleMobileWebAppStatusBarStyle}
                          onChange={(e) => handleInputChange('appleMobileWebAppStatusBarStyle', e.target.value)}
                        >
                          <option value="default">default</option>
                          <option value="black">black</option>
                          <option value="black-translucent">black-translucent</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Theme Color</Form.Label>
                        <Form.Control
                          type="color"
                          value={metaData.themeColor}
                          onChange={(e) => handleInputChange('themeColor', e.target.value)}
                        />
                        <Form.Text className="text-muted">Browser UI color on Android</Form.Text>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <Form.Label className="mb-0">Apple Mobile Web App Title</Form.Label>
                          <Button
                            variant="link"
                            size="sm"
                            className="p-0 text-muted"
                            onClick={() => {
                              const manifestName = sharedFields.manifestName;
                              if (manifestName) {
                                handleInputChange('appleMobileWebAppTitle', manifestName);
                              }
                            }}
                            disabled={!sharedFields.manifestName}
                            style={{ minWidth: '40px', flexShrink: 0 }}
                            title={sharedFields.manifestName ? "Copy from Web Manifest" : "No name in Web Manifest"}
                          >
                            <i className="bi bi-copy"></i>
                          </Button>
                        </div>
                        <Form.Control
                          type="text"
                          value={metaData.appleMobileWebAppTitle}
                          onChange={(e) => handleInputChange('appleMobileWebAppTitle', e.target.value)}
                          onFocus={() => {
                            if (!metaData.appleMobileWebAppTitle) {
                              const manifestName = sharedFields.manifestName;
                              if (manifestName) {
                                handleInputChange('appleMobileWebAppTitle', manifestName);
                              }
                            }
                          }}
                          placeholder="App Title"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <div className="d-flex align-items-center gap-2 mb-2">
                          <Form.Label className="mb-0">Application Name</Form.Label>
                          <Button
                            variant="link"
                            size="sm"
                            className="p-0 text-muted"
                            onClick={() => {
                              const manifestName = sharedFields.manifestName;
                              if (manifestName) {
                                handleInputChange('applicationName', manifestName);
                              }
                            }}
                            disabled={!sharedFields.manifestName}
                            style={{ minWidth: '40px', flexShrink: 0 }}
                            title={sharedFields.manifestName ? "Copy from Web Manifest" : "No name in Web Manifest"}
                          >
                            <i className="bi bi-copy"></i>
                          </Button>
                        </div>
                        <Form.Control
                          type="text"
                          value={metaData.applicationName}
                          onChange={(e) => handleInputChange('applicationName', e.target.value)}
                          onFocus={() => {
                            if (!metaData.applicationName) {
                              const manifestName = sharedFields.manifestName;
                              if (manifestName) {
                                handleInputChange('applicationName', manifestName);
                              }
                            }
                          }}
                          placeholder="App Name"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>MS Application Tile Color</Form.Label>
                        <Form.Control
                          type="color"
                          value={metaData.msapplicationTileColor}
                          onChange={(e) => handleInputChange('msapplicationTileColor', e.target.value)}
                        />
                        <Form.Text className="text-muted">Windows tile color</Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>MS Application Tile Image</Form.Label>
                        <Form.Control
                          type="text"
                          value={metaData.msapplicationTileImage}
                          onChange={(e) => handleInputChange('msapplicationTileImage', e.target.value)}
                          onFocus={() => {
                            if (!metaData.msapplicationTileImage && faviconData && faviconData.visibleIconSizes) {
                              const icon144 = faviconData.visibleIconSizes.find(icon => icon.size === '144×144');
                              if (icon144 && faviconData.selectedSizes && faviconData.selectedSizes[icon144.size]) {
                                const filename = icon144.filename.startsWith('.')
                                  ? `${faviconData.iconPrefixName}${icon144.filename}`
                                  : `${faviconData.iconPrefixName}-${icon144.filename}`;
                                const iconPath = faviconData.iconPath.startsWith('/') ? faviconData.iconPath.slice(1) : faviconData.iconPath;
                                const fullPath = `/${iconPath}/${filename}`;
                                handleInputChange('msapplicationTileImage', fullPath);
                              }
                            }
                          }}
                          placeholder="/mstile-144x144.png"
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                </Accordion.Body>
              </Accordion.Item>

              {/* Security & Privacy Tags */}
              <Accordion.Item eventKey="security">
                <Accordion.Header>
                  <strong>🔐 Security & Privacy Tags</strong>
                </Accordion.Header>
                <Accordion.Body>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Content Security Policy</Form.Label>
                        <Form.Control
                          type="text"
                          value={metaData.contentSecurityPolicy}
                          onChange={(e) => handleInputChange('contentSecurityPolicy', e.target.value)}
                          placeholder="default-src 'self'"
                        />
                        <Form.Text className="text-muted">CSP policy for security (multiple values separated by ;)</Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Referrer Policy</Form.Label>
                        <Form.Select
                          value={metaData.referrerPolicy}
                          onChange={(e) => handleInputChange('referrerPolicy', e.target.value)}
                        >
                          <option value="no-referrer">no-referrer</option>
                          <option value="no-referrer-when-downgrade">no-referrer-when-downgrade</option>
                          <option value="origin">origin</option>
                          <option value="origin-when-cross-origin">origin-when-cross-origin</option>
                          <option value="same-origin">same-origin</option>
                          <option value="strict-origin">strict-origin</option>
                          <option value="strict-origin-when-cross-origin">strict-origin-when-cross-origin</option>
                          <option value="unsafe-url">unsafe-url</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <Form.Label>Format Detection</Form.Label>
                    <Form.Select
                      multiple
                      value={metaData.formatDetection ? metaData.formatDetection.split(',').map(item => item.trim()) : []}
                      onChange={(e) => {
                        const selectedOptions = Array.from(e.target.selectedOptions, option => option.value);
                        handleInputChange('formatDetection', selectedOptions.join(', '));
                      }}
                    >
                      <option value="telephone=no">telephone=no</option>
                      <option value="email=no">email=no</option>
                      <option value="address=no">address=no</option>
                      <option value="date=no">date=no</option>
                      <option value="telephone=yes">telephone=yes</option>
                      <option value="email=yes">email=yes</option>
                      <option value="address=yes">address=yes</option>
                      <option value="date=yes">date=yes</option>
                    </Form.Select>
                    <Form.Text className="text-muted">Disables auto-linking on iOS (hold Ctrl/Cmd to select multiple)</Form.Text>
                  </Form.Group>
                </Accordion.Body>
              </Accordion.Item>

              {/* SEO & Social Enhancements */}
              <Accordion.Item eventKey="seo">
                <Accordion.Header>
                  <strong>📈 SEO & Social Enhancements</strong>
                </Accordion.Header>
                <Accordion.Body>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Rating</Form.Label>
                        <Form.Select
                          value={metaData.rating}
                          onChange={(e) => handleInputChange('rating', e.target.value)}
                        >
                          <option value="general">general</option>
                          <option value="mature">mature</option>
                          <option value="restricted">restricted</option>
                          <option value="14 years">14 years</option>
                          <option value="safe for kids">safe for kids</option>
                        </Form.Select>
                        <Form.Text className="text-muted">
                          Content rating - <a href="https://www.w3.org/TR/WCAG20/#content-adaptation" target="_blank" rel="noopener noreferrer">Learn more</a>
                        </Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Distribution</Form.Label>
                        <Form.Select
                          value={metaData.distribution}
                          onChange={(e) => handleInputChange('distribution', e.target.value)}
                        >
                          <option value="global">global</option>
                          <option value="local">local</option>
                          <option value="iu">iu (internal use)</option>
                        </Form.Select>
                        <Form.Text className="text-muted">
                          Content distribution scope - <a href="https://www.w3.org/TR/WCAG20/#content-adaptation" target="_blank" rel="noopener noreferrer">Learn more</a>
                        </Form.Text>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <Form.Label>Copyright</Form.Label>
                    <Form.Control
                      type="text"
                      value={metaData.copyright}
                      onChange={(e) => handleInputChange('copyright', e.target.value)}
                      placeholder="© 2025 Your Company"
                    />
                  </Form.Group>
                </Accordion.Body>
              </Accordion.Item>

              {/* Miscellaneous Tags */}
              <Accordion.Item eventKey="misc">
                <Accordion.Header>
                  <strong>🎮 Miscellaneous / Legacy Tags</strong>
                </Accordion.Header>
                <Accordion.Body>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Handheld Friendly</Form.Label>
                        <Form.Select
                          value={metaData.handheldFriendly}
                          onChange={(e) => handleInputChange('handheldFriendly', e.target.value)}
                        >
                          <option value="true">true</option>
                          <option value="false">false</option>
                        </Form.Select>
                        <Form.Text className="text-muted">Legacy mobile support</Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Viewport Fit</Form.Label>
                        <Form.Select
                          value={metaData.viewportFit}
                          onChange={(e) => handleInputChange('viewportFit', e.target.value)}
                        >
                          <option value="cover">cover</option>
                          <option value="contain">contain</option>
                          <option value="auto">auto</option>
                        </Form.Select>
                        <Form.Text className="text-muted">For iPhone X-style notches</Form.Text>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Subject</Form.Label>
                        <Form.Control
                          type="text"
                          value={metaData.subject}
                          onChange={(e) => handleInputChange('subject', e.target.value)}
                          placeholder="Topic of page"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Date</Form.Label>
                        <Form.Control
                          type="date"
                          value={metaData.date}
                          onChange={(e) => handleInputChange('date', e.target.value)}
                        />
                      </Form.Group>
                    </Col>
                  </Row>
                </Accordion.Body>
              </Accordion.Item>
            </>
          )}
        </Accordion>

        <div className="mt-4">
          <Button variant="primary" size="lg" onClick={generateMetaTags}>
            Generate Meta Tags
          </Button>
        </div>
      </Form>
    </div>
  );
});

MetaTagsTab.displayName = 'MetaTagsTab';

export default MetaTagsTab; 