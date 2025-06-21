import { useState, forwardRef, useImperativeHandle } from 'react';
import { Form, Button, Alert, Row, Col, Card, Accordion } from 'react-bootstrap';

const WebManifestTab = forwardRef(({ advancedMode, faviconData, sharedFields, setSharedFields }, ref) => {
  const [manifestData, setManifestData] = useState({
    name: '',
    shortName: '',
    description: '',
    startUrl: '/',
    display: 'standalone',
    orientation: 'portrait',
    themeColor: '#ffffff',
    backgroundColor: '#ffffff',
    scope: '/',
    lang: 'en',
    dir: 'ltr',
    categories: [],
    icons: [],
    screenshots: [],
    shortcuts: [],
    relatedApplications: [],
    preferRelatedApplications: false,
    edgeSidePanel: {
      preferredWidth: 400
    },
    launchHandler: {
      clientMode: 'focus-existing'
    },
    protocolHandlers: [],
    fileHandlers: [],
    shareTarget: null,
    handleLinks: 'preferred',
    displayOverride: [],
    id: '',
    scopeExtensions: []
  });

  const [customViewport, setCustomViewport] = useState('');
  const [customGenerator, setCustomGenerator] = useState('');
  const [customRobots, setCustomRobots] = useState('');
  const [parseUrl, setParseUrl] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [parseError, setParseError] = useState('');

  const handleInputChange = (field, value) => {
    setManifestData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleArrayChange = (field, index, value) => {
    setManifestData(prev => ({
      ...prev,
      [field]: prev[field].map((item, i) => i === index ? value : item)
    }));
  };

  const addArrayItem = (field, defaultItem = {}) => {
    setManifestData(prev => ({
      ...prev,
      [field]: [...prev[field], defaultItem]
    }));
  };

  const removeArrayItem = (field, index) => {
    setManifestData(prev => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== index)
    }));
  };

  const generateManifest = () => {
    const manifest = { ...manifestData };
    
    // Add favicon paths if available
    if (faviconData && faviconData.visibleIconSizes && faviconData.visibleIconSizes.length > 0) {
      const icons = [];
      const iconPath = faviconData.iconPath.startsWith('/') ? faviconData.iconPath.slice(1) : faviconData.iconPath;
      
      faviconData.visibleIconSizes.forEach(icon => {
        if (faviconData.selectedSizes[icon.size] || icon.status === 'R') {
          // Handle files that are just extensions (SVG, ICO)
          const filename = icon.filename.startsWith('.') 
            ? `${faviconData.iconPrefixName}${icon.filename}`
            : `${faviconData.iconPrefixName}-${icon.filename}`;
          
          const iconPath = faviconData.iconPath.startsWith('/') ? faviconData.iconPath.slice(1) : faviconData.iconPath;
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

    const manifestJson = JSON.stringify(manifest, null, 2);
    const blob = new Blob([manifestJson], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'manifest.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  useImperativeHandle(ref, () => ({
    getFilesForDownload: () => {
      const manifest = { ...manifestData };
      
      // Add favicon paths if available
      if (faviconData && faviconData.visibleIconSizes && faviconData.visibleIconSizes.length > 0) {
        const icons = [];
        const iconPath = faviconData.iconPath.startsWith('/') ? faviconData.iconPath.slice(1) : faviconData.iconPath;
        
        faviconData.visibleIconSizes.forEach(icon => {
          if (faviconData.selectedSizes[icon.size] || icon.status === 'R') {
            // Handle files that are just extensions (SVG, ICO)
            const filename = icon.filename.startsWith('.') 
              ? `${faviconData.iconPrefixName}${icon.filename}`
              : `${faviconData.iconPrefixName}-${icon.filename}`;
            
            const iconPath = faviconData.iconPath.startsWith('/') ? faviconData.iconPath.slice(1) : faviconData.iconPath;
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

      const manifestJson = JSON.stringify(manifest, null, 2);
      
      return [
        {
          name: 'manifest.json',
          content: new Blob([manifestJson], { type: 'application/json' })
        }
      ];
    }
  }));

  return (
    <div className="tab-content">
      <h3>Generate Web Manifest</h3>
      <Alert variant="info">
        Create a comprehensive web app manifest for your Progressive Web App.
        {advancedMode && " Advanced features are enabled."}
      </Alert>
      
      <Form>
        <Accordion defaultActiveKey="core">
          {/* Core Manifest Properties - Always Visible */}
          <Accordion.Item eventKey="core">
            <Accordion.Header>
              <strong>✅ Core Manifest Properties</strong>
            </Accordion.Header>
            <Accordion.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Name *</Form.Label>
                    <Form.Control
                      type="text"
                      value={manifestData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      placeholder="Full name of the web app"
                    />
                    <Form.Text className="text-muted">Displayed in install prompts</Form.Text>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Short Name *</Form.Label>
                    <Form.Control
                      type="text"
                      value={manifestData.shortName}
                      onChange={(e) => handleInputChange('shortName', e.target.value)}
                      placeholder="Short name for limited space"
                    />
                    <Form.Text className="text-muted">Used on home screen</Form.Text>
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Start URL *</Form.Label>
                    <Form.Control
                      type="text"
                      value={manifestData.startUrl}
                      onChange={(e) => handleInputChange('startUrl', e.target.value)}
                      placeholder="/"
                    />
                    <Form.Text className="text-muted">URL the app loads on launch</Form.Text>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Display Mode *</Form.Label>
                    <Form.Select
                      value={manifestData.display}
                      onChange={(e) => handleInputChange('display', e.target.value)}
                    >
                      <option value="fullscreen">fullscreen</option>
                      <option value="standalone">standalone</option>
                      <option value="minimal-ui">minimal-ui</option>
                      <option value="browser">browser</option>
                    </Form.Select>
                    <Form.Text className="text-muted">How the app is displayed</Form.Text>
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Background Color *</Form.Label>
                    <Form.Control
                      type="color"
                      value={manifestData.backgroundColor}
                      onChange={(e) => handleInputChange('backgroundColor', e.target.value)}
                    />
                    <Form.Text className="text-muted">Splash screen background</Form.Text>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Theme Color *</Form.Label>
                    <Form.Control
                      type="color"
                      value={manifestData.themeColor}
                      onChange={(e) => handleInputChange('themeColor', e.target.value)}
                    />
                    <Form.Text className="text-muted">Browser UI theme color</Form.Text>
                  </Form.Group>
                </Col>
              </Row>
            </Accordion.Body>
          </Accordion.Item>

          {/* Advanced Features - Only visible when advanced mode is enabled */}
          {advancedMode && (
            <>
              {/* Visual Appearance */}
              <Accordion.Item eventKey="visual">
                <Accordion.Header>
                  <strong>🎨 Visual Appearance</strong>
                </Accordion.Header>
                <Accordion.Body>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Orientation</Form.Label>
                        <Form.Select
                          value={manifestData.orientation}
                          onChange={(e) => handleInputChange('orientation', e.target.value)}
                        >
                          <option value="portrait">portrait</option>
                          <option value="landscape">landscape</option>
                          <option value="any">any</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Text Direction</Form.Label>
                        <Form.Select
                          value={manifestData.dir}
                          onChange={(e) => handleInputChange('dir', e.target.value)}
                        >
                          <option value="ltr">ltr (Left to Right)</option>
                          <option value="rtl">rtl (Right to Left)</option>
                          <option value="auto">auto</option>
                        </Form.Select>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Language</Form.Label>
                        <Form.Control
                          type="text"
                          value={manifestData.lang}
                          onChange={(e) => handleInputChange('lang', e.target.value)}
                          placeholder="en-US"
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Scope</Form.Label>
                        <Form.Control
                          type="text"
                          value={manifestData.scope}
                          onChange={(e) => handleInputChange('scope', e.target.value)}
                          placeholder="/"
                        />
                        <Form.Text className="text-muted">URL scope of the web app</Form.Text>
                      </Form.Group>
                    </Col>
                  </Row>
                  <Form.Group className="mb-3">
                    <div className="d-flex align-items-center gap-2 mb-2">
                      <Form.Label className="mb-0">Description</Form.Label>
                      <Button
                        variant="link"
                        size="sm"
                        className="p-0 text-muted"
                        onClick={() => {
                          const metaDescription = sharedFields.metaDescription;
                          if (metaDescription) {
                            handleInputChange('description', metaDescription);
                          }
                        }}
                        disabled={!sharedFields.metaDescription}
                        style={{ minWidth: '40px', flexShrink: 0 }}
                        title={sharedFields.metaDescription ? "Copy description from the Meta Tags section" : "No description in Meta Tags section"}
                      >
                        <i className="bi bi-copy"></i>
                      </Button>
                    </div>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={manifestData.description}
                      onChange={(e) => handleInputChange('description', e.target.value)}
                      placeholder="A short description of the app's purpose"
                    />
                  </Form.Group>
                  <Form.Check
                    type="switch"
                    id="prefer-related-apps"
                    label="Prefer Related Applications"
                    checked={manifestData.preferRelatedApplications}
                    onChange={(e) => handleInputChange('preferRelatedApplications', e.target.checked)}
                  />
                </Accordion.Body>
              </Accordion.Item>

              {/* Related Applications */}
              <Accordion.Item eventKey="related">
                <Accordion.Header>
                  <strong>🧩 Related Applications</strong>
                </Accordion.Header>
                <Accordion.Body>
                  <div className="mb-3">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <h6>Related Apps</h6>
                      <Button size="sm" onClick={() => addArrayItem('relatedApplications', { platform: '', url: '', id: '' })}>
                        Add App
                      </Button>
                    </div>
                    {manifestData.relatedApplications.map((app, appIndex) => (
                      <Card key={`app-${appIndex}`} className="mb-2 related-app-card">
                        <Card.Body>
                          <Row>
                            <Col md={3}>
                              <Form.Select
                                value={app.platform}
                                onChange={(e) => handleArrayChange('relatedApplications', appIndex, { ...app, platform: e.target.value })}
                              >
                                <option value="">Select Platform</option>
                                <option value="play">Google Play</option>
                                <option value="itunes">App Store</option>
                                <option value="webapp">Web App</option>
                              </Form.Select>
                            </Col>
                            <Col md={4}>
                              <Form.Control
                                placeholder="App URL"
                                value={app.url}
                                onChange={(e) => handleArrayChange('relatedApplications', appIndex, { ...app, url: e.target.value })}
                              />
                            </Col>
                            <Col md={3}>
                              <Form.Control
                                placeholder="App ID"
                                value={app.id}
                                onChange={(e) => handleArrayChange('relatedApplications', appIndex, { ...app, id: e.target.value })}
                              />
                            </Col>
                            <Col md={2}>
                              <Button size="sm" variant="danger" onClick={() => removeArrayItem('relatedApplications', appIndex)}>
                                Remove
                              </Button>
                            </Col>
                          </Row>
                        </Card.Body>
                      </Card>
                    ))}
                  </div>
                </Accordion.Body>
              </Accordion.Item>

              {/* Categorization */}
              <Accordion.Item eventKey="categories">
                <Accordion.Header>
                  <strong>🏷️ Categorization</strong>
                </Accordion.Header>
                <Accordion.Body>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Categories</Form.Label>
                        <Form.Control
                          type="text"
                          value={manifestData.categories.join(', ')}
                          onChange={(e) => handleInputChange('categories', e.target.value.split(',').map(cat => cat.trim()).filter(cat => cat))}
                          placeholder="productivity, education"
                        />
                        <Form.Text className="text-muted">Comma-separated categories</Form.Text>
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>IARC Rating ID</Form.Label>
                        <Form.Control
                          type="text"
                          value={manifestData.iarc_rating_id}
                          onChange={(e) => handleInputChange('iarc_rating_id', e.target.value)}
                          placeholder="e58d60a31bd13405e02c"
                        />
                        <Form.Text className="text-muted">
                          International Age Rating Coalition - <a href="https://www.globalratings.com/" target="_blank" rel="noopener noreferrer">Learn more</a>
                        </Form.Text>
                      </Form.Group>
                    </Col>
                  </Row>
                </Accordion.Body>
              </Accordion.Item>
            </>
          )}
        </Accordion>

        <div className="mt-4">
          <Button variant="primary" size="lg" onClick={generateManifest}>
            Generate Web Manifest
          </Button>
        </div>
      </Form>
    </div>
  );
});

WebManifestTab.displayName = 'WebManifestTab';

export default WebManifestTab; 