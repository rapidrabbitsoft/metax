import { useState, forwardRef, useImperativeHandle } from 'react';
import { Form, Button, Alert, Row, Col, Card, Accordion } from 'react-bootstrap';

const RobotsTab = forwardRef(({ advancedMode }, ref) => {
  const [robotsData, setRobotsData] = useState({
    // User Agent Groups
    userAgentGroups: [
      {
        userAgent: '*',
        disallow: [''],
        allow: [''],
        crawlDelay: '',
        cleanParam: '',
        host: ''
      }
    ],
    
    // Global Settings
    sitemap: '',
    comments: ''
  });

  const handleUserAgentChange = (index, field, value) => {
    setRobotsData(prev => ({
      ...prev,
      userAgentGroups: prev.userAgentGroups.map((group, i) => 
        i === index ? { ...group, [field]: value } : group
      )
    }));
  };

  const handleArrayChange = (index, field, arrayIndex, value) => {
    setRobotsData(prev => ({
      ...prev,
      userAgentGroups: prev.userAgentGroups.map((group, i) => 
        i === index ? {
          ...group,
          [field]: group[field].map((item, j) => j === arrayIndex ? value : item)
        } : group
      )
    }));
  };

  const addArrayItem = (index, field) => {
    setRobotsData(prev => ({
      ...prev,
      userAgentGroups: prev.userAgentGroups.map((group, i) => 
        i === index ? {
          ...group,
          [field]: [...group[field], '']
        } : group
      )
    }));
  };

  const removeArrayItem = (index, field, arrayIndex) => {
    setRobotsData(prev => ({
      ...prev,
      userAgentGroups: prev.userAgentGroups.map((group, i) => 
        i === index ? {
          ...group,
          [field]: group[field].filter((_, j) => j !== arrayIndex)
        } : group
      )
    }));
  };

  const addUserAgentGroup = () => {
    setRobotsData(prev => ({
      ...prev,
      userAgentGroups: [...prev.userAgentGroups, {
        userAgent: '*',
        disallow: [''],
        allow: [''],
        crawlDelay: '',
        cleanParam: '',
        host: ''
      }]
    }));
  };

  const removeUserAgentGroup = (index) => {
    setRobotsData(prev => ({
      ...prev,
      userAgentGroups: prev.userAgentGroups.filter((_, i) => i !== index)
    }));
  };

  const generateRobotsTxt = () => {
    let robotsTxt = '';
    
    // Add comments if provided
    if (robotsData.comments) {
      robotsTxt += `# ${robotsData.comments}\n\n`;
    }
    
    // Generate each user agent group
    robotsData.userAgentGroups.forEach((group, index) => {
      if (index > 0) robotsTxt += '\n';
      
      // User-agent directive
      robotsTxt += `User-agent: ${group.userAgent}\n`;
      
      // Disallow directives
      group.disallow.forEach(path => {
        if (path.trim()) {
          robotsTxt += `Disallow: ${path}\n`;
        }
      });
      
      // Allow directives
      group.allow.forEach(path => {
        if (path.trim()) {
          robotsTxt += `Allow: ${path}\n`;
        }
      });
      
      // Crawl-delay (Bing, Yandex only)
      if (group.crawlDelay && advancedMode) {
        robotsTxt += `Crawl-delay: ${group.crawlDelay}\n`;
      }
      
      // Clean-param (Yandex only)
      if (group.cleanParam && advancedMode) {
        robotsTxt += `Clean-param: ${group.cleanParam}\n`;
      }
      
      // Host (Yandex only)
      if (group.host && advancedMode) {
        robotsTxt += `Host: ${group.host}\n`;
      }
    });
    
    // Add sitemap if provided
    if (robotsData.sitemap) {
      robotsTxt += `\nSitemap: ${robotsData.sitemap}\n`;
    }
    
    // Download the file
    const blob = new Blob([robotsTxt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'robots.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  useImperativeHandle(ref, () => ({
    getFilesForDownload: () => {
      let robotsTxt = '';
      
      // Add comments if provided
      if (robotsData.comments) {
        robotsTxt += `# ${robotsData.comments}\n\n`;
      }
      
      // Generate each user agent group
      robotsData.userAgentGroups.forEach((group, index) => {
        if (index > 0) robotsTxt += '\n';
        
        // User-agent directive
        robotsTxt += `User-agent: ${group.userAgent}\n`;
        
        // Disallow directives
        group.disallow.forEach(path => {
          if (path.trim()) {
            robotsTxt += `Disallow: ${path}\n`;
          }
        });
        
        // Allow directives
        group.allow.forEach(path => {
          if (path.trim()) {
            robotsTxt += `Allow: ${path}\n`;
          }
        });
        
        // Crawl-delay (Bing, Yandex only)
        if (group.crawlDelay && advancedMode) {
          robotsTxt += `Crawl-delay: ${group.crawlDelay}\n`;
        }
        
        // Clean-param (Yandex only)
        if (group.cleanParam && advancedMode) {
          robotsTxt += `Clean-param: ${group.cleanParam}\n`;
        }
        
        // Host (Yandex only)
        if (group.host && advancedMode) {
          robotsTxt += `Host: ${group.host}\n`;
        }
      });
      
      // Add sitemap if provided
      if (robotsData.sitemap) {
        robotsTxt += `\nSitemap: ${robotsData.sitemap}\n`;
      }
      
      return [
        {
          name: 'robots.txt',
          content: new Blob([robotsTxt], { type: 'text/plain' })
        }
      ];
    }
  }));

  return (
    <div className="tab-content">
      <h3>Generate Robots.txt</h3>
      <Alert variant="info">
        Create a robots.txt file to control how search engines crawl your website.
        {advancedMode && " Advanced features are enabled."}
      </Alert>
      
      <Form>
        <Accordion defaultActiveKey="global">
          {/* Global Settings - Always Visible */}
          <Accordion.Item eventKey="global">
            <Accordion.Header className="bg-light">
              <strong>🌐 Global Settings</strong>
            </Accordion.Header>
            <Accordion.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Sitemap URL</Form.Label>
                    <Form.Control
                      type="url"
                      value={robotsData.sitemap}
                      onChange={(e) => setRobotsData(prev => ({ ...prev, sitemap: e.target.value }))}
                      placeholder="https://example.com/sitemap.xml"
                    />
                    <Form.Text className="text-muted">Points to your XML sitemap location</Form.Text>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Comments</Form.Label>
                    <Form.Control
                      type="text"
                      value={robotsData.comments}
                      onChange={(e) => setRobotsData(prev => ({ ...prev, comments: e.target.value }))}
                      placeholder="Optional comments for the robots.txt file"
                    />
                    <Form.Text className="text-muted">Will be added as a comment at the top</Form.Text>
                  </Form.Group>
                </Col>
              </Row>
            </Accordion.Body>
          </Accordion.Item>

          {/* User Agent Groups - Always Visible */}
          <Accordion.Item eventKey="useragents">
            <Accordion.Header className="bg-light">
              <strong>🤖 User Agent Groups</strong>
            </Accordion.Header>
            <Accordion.Body>
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6>User Agent Rules</h6>
                  <Button size="sm" onClick={addUserAgentGroup}>
                    Add User Agent Group
                  </Button>
                </div>
                
                {robotsData.userAgentGroups.map((group, index) => (
                  <Card key={`user-agent-group-${index}`} className="mb-3 user-agent-group-card">
                    <Card.Header className="d-flex justify-content-between align-items-center bg-light">
                      <strong>User Agent Group {index + 1}</strong>
                      {robotsData.userAgentGroups.length > 1 && (
                        <Button size="sm" variant="danger" onClick={() => removeUserAgentGroup(index)}>
                          Remove Group
                        </Button>
                      )}
                    </Card.Header>
                    <Card.Body>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>User Agent</Form.Label>
                            <Form.Select
                              value={group.userAgent}
                              onChange={(e) => handleUserAgentChange(index, 'userAgent', e.target.value)}
                            >
                              <option value="*">* (All bots)</option>
                              <option value="Googlebot">Googlebot</option>
                              <option value="bingbot">Bingbot</option>
                              <option value="Yandex">Yandex</option>
                              <option value="Slurp">Slurp (Yahoo)</option>
                              <option value="DuckDuckBot">DuckDuckBot</option>
                              <option value="Baiduspider">Baiduspider</option>
                              <option value="custom">Custom...</option>
                            </Form.Select>
                            {group.userAgent === 'custom' && (
                              <Form.Control
                                type="text"
                                className="mt-2"
                                placeholder="Enter custom user agent"
                                onChange={(e) => handleUserAgentChange(index, 'userAgent', e.target.value)}
                              />
                            )}
                          </Form.Group>
                        </Col>
                        {advancedMode && (
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label>Host (Yandex only)</Form.Label>
                              <Form.Control
                                type="text"
                                value={group.host}
                                onChange={(e) => handleUserAgentChange(index, 'host', e.target.value)}
                                placeholder="example.com"
                              />
                              <Form.Text className="text-muted">Preferred domain for Yandex</Form.Text>
                            </Form.Group>
                          </Col>
                        )}
                      </Row>

                      {/* Disallow Rules */}
                      <div className="mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <h6>Disallow Rules</h6>
                          <Button size="sm" onClick={() => addArrayItem(index, 'disallow')}>
                            Add Disallow
                          </Button>
                        </div>
                        {group.disallow.map((path, pathIndex) => (
                          <div key={`disallow-${index}-${pathIndex}`} className="input-group mb-2">
                            <Form.Control
                              type="text"
                              value={path}
                              onChange={(e) => handleArrayChange(index, 'disallow', pathIndex, e.target.value)}
                              placeholder="/admin/, /private/, /*.pdf$"
                            />
                            <div className="input-group-append">
                              <Button size="sm" variant="danger" onClick={() => removeArrayItem(index, 'disallow', pathIndex)}>
                                Remove
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Allow Rules */}
                      <div className="mb-3">
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <h6>Allow Rules</h6>
                          <Button size="sm" onClick={() => addArrayItem(index, 'allow')}>
                            Add Allow
                          </Button>
                        </div>
                        {group.allow.map((path, pathIndex) => (
                          <div key={`allow-${index}-${pathIndex}`} className="input-group mb-2">
                            <Form.Control
                              type="text"
                              value={path}
                              onChange={(e) => handleArrayChange(index, 'allow', pathIndex, e.target.value)}
                              placeholder="/admin/public-info.html"
                            />
                            <div className="input-group-append">
                              <Button size="sm" variant="danger" onClick={() => removeArrayItem(index, 'allow', pathIndex)}>
                                Remove
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Advanced Options - Only visible when advanced mode is enabled */}
                      {advancedMode && (
                        <Row>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label>Crawl Delay (seconds)</Form.Label>
                              <Form.Control
                                type="number"
                                min="0"
                                step="0.1"
                                value={group.crawlDelay}
                                onChange={(e) => handleUserAgentChange(index, 'crawlDelay', e.target.value)}
                                placeholder="10"
                              />
                              <Form.Text className="text-muted">Supported by Bing and Yandex (not Google)</Form.Text>
                            </Form.Group>
                          </Col>
                          <Col md={6}>
                            <Form.Group className="mb-3">
                              <Form.Label>Clean Param (Yandex only)</Form.Label>
                              <Form.Control
                                type="text"
                                value={group.cleanParam}
                                onChange={(e) => handleUserAgentChange(index, 'cleanParam', e.target.value)}
                                placeholder="ref /products/"
                              />
                              <Form.Text className="text-muted">Remove tracking parameters from indexing</Form.Text>
                            </Form.Group>
                          </Col>
                        </Row>
                      )}
                    </Card.Body>
                  </Card>
                ))}
              </div>
            </Accordion.Body>
          </Accordion.Item>
        </Accordion>

        <div className="mt-4">
          <Button variant="primary" size="lg" onClick={generateRobotsTxt}>
            Generate Robots.txt
          </Button>
        </div>
      </Form>
    </div>
  );
});

RobotsTab.displayName = 'RobotsTab';

export default RobotsTab; 