import { useState, useEffect, useCallback, useRef } from 'react';
import { Container, Row, Col, Form, Nav, Tab, Alert, Button } from 'react-bootstrap';
import JSZip from 'jszip';
import IconsTab from './components/IconsTab';
import RobotsTab from './components/RobotsTab';
import HumansTab from './components/HumansTab';
import WebManifestTab from './components/WebManifestTab';
import MetaTagsTab from './components/MetaTagsTab';
import ScreenshotsTab from './components/ScreenshotsTab';
import ConfigNavbar from './components/ConfigNavbar';

function App() {
  const [advancedMode, setAdvancedMode] = useState(() => {
    // Initialize from localStorage, default to false if not set
    const saved = localStorage.getItem('metx-advanced-mode');
    return saved ? JSON.parse(saved) : false;
  });
  const [activeTab, setActiveTab] = useState('icons');
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [faviconData, setFaviconData] = useState({
    iconPath: '/icons',
    iconPrefixName: 'icon',
    selectedSizes: {},
    visibleIconSizes: []
  });

  // Shared field values for copying between components
  const [sharedFields, setSharedFields] = useState({
    manifestName: '',
    manifestDescription: '',
    metaDescription: ''
  });

  // Track currently loaded configuration
  const [currentConfigId, setCurrentConfigId] = useState(null);

  // Refs for tab components to access their download functions
  const iconsTabRef = useRef();
  const screenshotsTabRef = useRef();
  const robotsTabRef = useRef();
  const humansTabRef = useRef();
  const manifestTabRef = useRef();
  const metaTagsTabRef = useRef();

  // Master download function
  const handleMasterDownload = async () => {
    try {
      const zip = new JSZip();
      let hasFiles = false;

      // Create folders for organization
      const iconsFolder = zip.folder('favicons');
      const screenshotsFolder = zip.folder('screenshots');
      const configFolder = zip.folder('config');

      // Collect files from each tab
      const promises = [];

      // Icons tab
      if (iconsTabRef.current?.getFilesForDownload) {
        promises.push(
          iconsTabRef.current.getFilesForDownload().then(files => {
            if (files && files.length > 0) {
              files.forEach(file => {
                iconsFolder.file(file.name, file.content);
                hasFiles = true;
              });
            }
          })
        );
      }

      // Screenshots tab
      if (screenshotsTabRef.current?.getFilesForDownload) {
        promises.push(
          screenshotsTabRef.current.getFilesForDownload().then(files => {
            if (files && files.length > 0) {
              files.forEach(file => {
                screenshotsFolder.file(file.name, file.content);
                hasFiles = true;
              });
            }
          })
        );
      }

      // Robots.txt tab
      if (robotsTabRef.current?.getFilesForDownload) {
        promises.push(
          robotsTabRef.current.getFilesForDownload().then(files => {
            if (files && files.length > 0) {
              files.forEach(file => {
                configFolder.file(file.name, file.content);
                hasFiles = true;
              });
            }
          })
        );
      }

      // Humans.txt tab
      if (humansTabRef.current?.getFilesForDownload) {
        promises.push(
          humansTabRef.current.getFilesForDownload().then(files => {
            if (files && files.length > 0) {
              files.forEach(file => {
                configFolder.file(file.name, file.content);
                hasFiles = true;
              });
            }
          })
        );
      }

      // Web Manifest tab
      if (manifestTabRef.current?.getFilesForDownload) {
        promises.push(
          manifestTabRef.current.getFilesForDownload().then(files => {
            if (files && files.length > 0) {
              files.forEach(file => {
                configFolder.file(file.name, file.content);
                hasFiles = true;
              });
            }
          })
        );
      }

      // Meta Tags tab
      if (metaTagsTabRef.current?.getFilesForDownload) {
        promises.push(
          metaTagsTabRef.current.getFilesForDownload().then(files => {
            if (files && files.length > 0) {
              files.forEach(file => {
                configFolder.file(file.name, file.content);
                hasFiles = true;
              });
            }
          })
        );
      }

      // Wait for all downloads to complete
      await Promise.all(promises);

      if (!hasFiles) {
        alert('No files available for download. Please generate some content first.');
        return;
      }

      // Generate and download the zip file
      const content = await zip.generateAsync({ type: 'blob' });
      const url = URL.createObjectURL(content);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'metx-project.zip';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

    } catch (error) {
      // eslint-disable-next-line no-console
      console.error('Error creating master download:', error);
      alert('Error creating download package. Please try again.');
    }
  };

  // Handle online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Handle URL parameters for direct tab access
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const tabParam = urlParams.get('tab');
    if (tabParam && ['icons', 'screenshots', 'robots', 'humans', 'manifest', 'meta'].includes(tabParam)) {
      setActiveTab(tabParam);
    }
  }, []);

  // Update URL when tab changes
  const handleTabSelect = useCallback((tab) => {
    setActiveTab(tab);
    const url = new URL(window.location);
    url.searchParams.set('tab', tab);
    window.history.replaceState({}, '', url);
  }, []);

  // Handle advanced mode toggle
  const handleAdvancedModeToggle = useCallback(() => {
    const newMode = !advancedMode;
    setAdvancedMode(newMode);
    localStorage.setItem('metx-advanced-mode', JSON.stringify(advancedMode));
  }, [advancedMode]);

  // Persist advanced mode to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('metx-advanced-mode', JSON.stringify(advancedMode));
  }, [advancedMode]);

  // Gather all relevant app state for saving
  const getAppState = () => ({
    advancedMode,
    activeTab,
    faviconData,
    sharedFields,
    // Optionally, you can add more state here if needed
  });

  // Restore all relevant app state from a config
  const setAppStateFromConfig = (state) => {
    if (state.advancedMode !== undefined) setAdvancedMode(state.advancedMode);
    if (state.activeTab) setActiveTab(state.activeTab);
    if (state.faviconData) setFaviconData(state.faviconData);
    if (state.sharedFields) setSharedFields(state.sharedFields);
    // Optionally, restore more state here if needed
  };

  return (
    <>
      <ConfigNavbar 
        appState={getAppState()} 
        setAppState={setAppStateFromConfig}
        currentConfigId={currentConfigId}
        setCurrentConfigId={setCurrentConfigId}
      />
      <Container fluid className="px-4 py-3">
        <Row className="align-items-center">
          <Col>
            <h1 className="h3 mb-0">
              <i className="bi bi-gear-fill me-2"></i>
              MetX
            </h1>
            <small className="text-muted">Favicon & Meta Generator</small>
          </Col>
        </Row>
        <Row>
          <Col>
            {/* Header */}
            <header className="text-center mb-4">
              <h1 className="display-4 fw-bold text-primary mb-2">
                <i className="bi bi-palette-fill me-3"></i>
                MetX
              </h1>
              <p className="lead text-muted mb-3">
                Generate favicons, meta tags, robots.txt, humans.txt, web manifest files, and app store screenshots
              </p>
              
              {/* Offline Alert */}
              {!isOnline && (
                <Alert variant="warning" className="d-inline-block">
                  <i className="bi bi-wifi-off me-2"></i>
                  You&apos;re currently offline. Some features may be limited.
                </Alert>
              )}
            </header>
            
            {/* Advanced Toggle */}
            <div className="d-flex justify-content-center mb-4">
              <Form.Check
                type="switch"
                id="advanced-mode-switch"
                label={
                  <span>
                    <i className="bi bi-gear-fill me-2"></i>
                    Advanced Features
                  </span>
                }
                checked={advancedMode}
                onChange={handleAdvancedModeToggle}
                className="fw-semibold"
              />
            </div>

            {/* Master Download Button */}
            <div className="d-flex justify-content-center mb-4">
              <Button 
                variant="success" 
                size="lg" 
                onClick={handleMasterDownload}
                className="px-4"
              >
                <i className="bi bi-download me-2"></i>
                Download All Files
              </Button>
            </div>

            {/* Navigation Tabs */}
            <Nav variant="tabs" activeKey={activeTab} onSelect={handleTabSelect}>
              <Nav.Item>
                <Nav.Link eventKey="icons" className="d-flex align-items-center">
                  <i className="bi bi-palette me-2"></i>
                  Favicons
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="screenshots" className="d-flex align-items-center">
                  <i className="bi bi-phone me-2"></i>
                  Screenshots
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="robots" className="d-flex align-items-center">
                  <i className="bi bi-robot me-2"></i>
                  Robots.txt
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="humans" className="d-flex align-items-center">
                  <i className="bi bi-people me-2"></i>
                  Humans.txt
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="manifest" className="d-flex align-items-center">
                  <i className="bi bi-app me-2"></i>
                  Web Manifest
                </Nav.Link>
              </Nav.Item>
              <Nav.Item>
                <Nav.Link eventKey="meta" className="d-flex align-items-center">
                  <i className="bi bi-tags me-2"></i>
                  Meta Tags
                </Nav.Link>
              </Nav.Item>
            </Nav>

            {/* Tab Content */}
            <Tab.Content>
              <Tab.Pane active={activeTab === 'icons'}>
                <IconsTab advancedMode={advancedMode} faviconData={faviconData} setFaviconData={setFaviconData} ref={iconsTabRef} />
              </Tab.Pane>
              <Tab.Pane active={activeTab === 'screenshots'}>
                <ScreenshotsTab advancedMode={advancedMode} ref={screenshotsTabRef} />
              </Tab.Pane>
              <Tab.Pane active={activeTab === 'robots'}>
                <RobotsTab advancedMode={advancedMode} ref={robotsTabRef} />
              </Tab.Pane>
              <Tab.Pane active={activeTab === 'humans'}>
                <HumansTab advancedMode={advancedMode} ref={humansTabRef} />
              </Tab.Pane>
              <Tab.Pane active={activeTab === 'manifest'}>
                <WebManifestTab advancedMode={advancedMode} faviconData={faviconData} sharedFields={sharedFields} setSharedFields={setSharedFields} ref={manifestTabRef} />
              </Tab.Pane>
              <Tab.Pane active={activeTab === 'meta'}>
                <MetaTagsTab advancedMode={advancedMode} faviconData={faviconData} sharedFields={sharedFields} setSharedFields={setSharedFields} ref={metaTagsTabRef} />
              </Tab.Pane>
            </Tab.Content>

            {/* Footer */}
            <footer className="mt-auto py-3 text-center text-muted">
              <small>
                Made with <i className="bi bi-heart-fill text-danger"></i> by the MetX Team
                <br />
                <a href="https://github.com/metx/metx" className="text-decoration-none">
                  <i className="bi bi-github me-1"></i>GitHub
                </a>
                {' • '}
                <a href="https://github.com/metx/metx/issues" className="text-decoration-none">
                  <i className="bi bi-bug me-1"></i>Report Issues
                </a>
              </small>
            </footer>
          </Col>
        </Row>
      </Container>
    </>
  );
}

export default App; 