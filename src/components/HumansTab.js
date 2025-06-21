import { useState, forwardRef, useImperativeHandle } from 'react';
import { Form, Button, Alert, Row, Col, Card, Accordion } from 'react-bootstrap';

const HumansTab = forwardRef(({ advancedMode }, ref) => {
  const [humansData, setHumansData] = useState({
    // Team Section
    team: [
      {
        name: '',
        role: '',
        twitter: '',
        github: '',
        email: '',
        website: '',
        location: ''
      }
    ],
    
    // Site Section
    site: {
      standards: '',
      components: '',
      software: '',
      hosting: '',
      languages: 'en-US',
      lastUpdate: new Date().toISOString().split('T')[0].replace(/-/g, '/')
    },
    
    // Optional Sections
    thanks: '',
    sitePurpose: ''
  });

  const handleTeamChange = (index, field, value) => {
    setHumansData(prev => ({
      ...prev,
      team: prev.team.map((member, i) => 
        i === index ? { ...member, [field]: value } : member
      )
    }));
  };

  const addTeamMember = () => {
    setHumansData(prev => ({
      ...prev,
      team: [...prev.team, {
        name: '',
        role: '',
        twitter: '',
        github: '',
        email: '',
        website: '',
        location: ''
      }]
    }));
  };

  const removeTeamMember = (index) => {
    setHumansData(prev => ({
      ...prev,
      team: prev.team.filter((_, i) => i !== index)
    }));
  };

  const handleSiteChange = (field, value) => {
    setHumansData(prev => ({
      ...prev,
      site: { ...prev.site, [field]: value }
    }));
  };

  const generateHumansTxt = () => {
    let humansTxt = '';
    
    // Team Section
    humansTxt += '/* TEAM */\n';
    humansData.team.forEach(member => {
      if (member.name) humansTxt += `Name: ${member.name}\n`;
      if (member.role) humansTxt += `Role: ${member.role}\n`;
      if (member.twitter) humansTxt += `Twitter: ${member.twitter}\n`;
      if (member.github) humansTxt += `GitHub: ${member.github}\n`;
      if (member.email) humansTxt += `Email: ${member.email}\n`;
      if (member.website) humansTxt += `Website: ${member.website}\n`;
      if (member.location) humansTxt += `Location: ${member.location}\n`;
      humansTxt += '\n';
    });
    
    // Site Section
    humansTxt += '/* SITE */\n';
    if (humansData.site.standards) humansTxt += `Standards: ${humansData.site.standards}\n`;
    if (humansData.site.components) humansTxt += `Components: ${humansData.site.components}\n`;
    if (humansData.site.software) humansTxt += `Software: ${humansData.site.software}\n`;
    if (humansData.site.hosting) humansTxt += `Hosting: ${humansData.site.hosting}\n`;
    if (humansData.site.languages) humansTxt += `Languages: ${humansData.site.languages}\n`;
    if (humansData.site.lastUpdate) humansTxt += `Last update: ${humansData.site.lastUpdate}\n`;
    humansTxt += '\n';
    
    // Optional Sections
    if (humansData.thanks) {
      humansTxt += '/* THANKS */\n';
      humansTxt += `${humansData.thanks}\n\n`;
    }
    
    if (humansData.sitePurpose) {
      humansTxt += '/* SITE PURPOSE */\n';
      humansTxt += `${humansData.sitePurpose}\n\n`;
    }
    
    // Download the file
    const blob = new Blob([humansTxt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'humans.txt';
    a.click();
    URL.revokeObjectURL(url);
  };

  useImperativeHandle(ref, () => ({
    getFilesForDownload: () => {
      let humansTxt = '';
      
      // Team Section
      humansTxt += '/* TEAM */\n';
      humansData.team.forEach(member => {
        if (member.name) humansTxt += `Name: ${member.name}\n`;
        if (member.role) humansTxt += `Role: ${member.role}\n`;
        if (member.twitter) humansTxt += `Twitter: ${member.twitter}\n`;
        if (member.github) humansTxt += `GitHub: ${member.github}\n`;
        if (member.email) humansTxt += `Email: ${member.email}\n`;
        if (member.website) humansTxt += `Website: ${member.website}\n`;
        if (member.location) humansTxt += `Location: ${member.location}\n`;
        humansTxt += '\n';
      });
      
      // Site Section
      humansTxt += '/* SITE */\n';
      if (humansData.site.standards) humansTxt += `Standards: ${humansData.site.standards}\n`;
      if (humansData.site.components) humansTxt += `Components: ${humansData.site.components}\n`;
      if (humansData.site.software) humansTxt += `Software: ${humansData.site.software}\n`;
      if (humansData.site.hosting) humansTxt += `Hosting: ${humansData.site.hosting}\n`;
      if (humansData.site.languages) humansTxt += `Languages: ${humansData.site.languages}\n`;
      if (humansData.site.lastUpdate) humansTxt += `Last update: ${humansData.site.lastUpdate}\n`;
      humansTxt += '\n';
      
      // Optional Sections
      if (humansData.thanks) {
        humansTxt += '/* THANKS */\n';
        humansTxt += `${humansData.thanks}\n\n`;
      }
      
      if (humansData.sitePurpose) {
        humansTxt += '/* SITE PURPOSE */\n';
        humansTxt += `${humansData.sitePurpose}\n\n`;
      }
      
      return [
        {
          name: 'humans.txt',
          content: new Blob([humansTxt], { type: 'text/plain' })
        }
      ];
    }
  }));

  return (
    <div className="tab-content">
      <h3>Generate Humans.txt</h3>
      <Alert variant="info">
        Create a humans.txt file to give credit to the people who built your website.
        {advancedMode && " Advanced features are enabled."}
      </Alert>
      
      <Form>
        <Accordion defaultActiveKey="team">
          {/* Team Section - Always Visible */}
          <Accordion.Item eventKey="team">
            <Accordion.Header>
              <strong>👥 TEAM Section – People Credits</strong>
            </Accordion.Header>
            <Accordion.Body>
              <div className="mb-3">
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h6>Team Members</h6>
                  <Button size="sm" onClick={addTeamMember}>
                    Add Team Member
                  </Button>
                </div>
                
                {humansData.team.map((member, index) => (
                  <Card key={`team-member-${member.name || index}`} className="mb-3">
                    <Card.Header className="d-flex justify-content-between align-items-center">
                      <strong>Team Member {index + 1}</strong>
                      {humansData.team.length > 1 && (
                        <Button size="sm" variant="danger" onClick={() => removeTeamMember(index)}>
                          Remove
                        </Button>
                      )}
                    </Card.Header>
                    <Card.Body>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Name</Form.Label>
                            <Form.Control
                              type="text"
                              value={member.name}
                              onChange={(e) => handleTeamChange(index, 'name', e.target.value)}
                              placeholder="John Doe"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Role</Form.Label>
                            <Form.Control
                              type="text"
                              value={member.role}
                              onChange={(e) => handleTeamChange(index, 'role', e.target.value)}
                              placeholder="Front-End Developer"
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Twitter</Form.Label>
                            <Form.Control
                              type="text"
                              value={member.twitter}
                              onChange={(e) => handleTeamChange(index, 'twitter', e.target.value)}
                              placeholder="@johndoe"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>GitHub</Form.Label>
                            <Form.Control
                              type="text"
                              value={member.github}
                              onChange={(e) => handleTeamChange(index, 'github', e.target.value)}
                              placeholder="github.com/johndoe"
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Email</Form.Label>
                            <Form.Control
                              type="email"
                              value={member.email}
                              onChange={(e) => handleTeamChange(index, 'email', e.target.value)}
                              placeholder="john@example.com"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Website</Form.Label>
                            <Form.Control
                              type="url"
                              value={member.website}
                              onChange={(e) => handleTeamChange(index, 'website', e.target.value)}
                              placeholder="https://johndoe.com"
                            />
                          </Form.Group>
                        </Col>
                      </Row>
                      <Form.Group className="mb-3">
                        <Form.Label>Location</Form.Label>
                        <Form.Control
                          type="text"
                          value={member.location}
                          onChange={(e) => handleTeamChange(index, 'location', e.target.value)}
                          placeholder="New York, USA"
                        />
                      </Form.Group>
                    </Card.Body>
                  </Card>
                ))}
              </div>
            </Accordion.Body>
          </Accordion.Item>

          {/* Site Section - Always Visible */}
          <Accordion.Item eventKey="site">
            <Accordion.Header>
              <strong>🏗️ SITE Section – Technical Details</strong>
            </Accordion.Header>
            <Accordion.Body>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Standards</Form.Label>
                    <Form.Control
                      type="text"
                      value={humansData.site.standards}
                      onChange={(e) => handleSiteChange('standards', e.target.value)}
                      placeholder="HTML5, CSS3, ES6"
                    />
                    <Form.Text className="text-muted">Web standards used (e.g., HTML5, CSS3)</Form.Text>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Components</Form.Label>
                    <Form.Control
                      type="text"
                      value={humansData.site.components}
                      onChange={(e) => handleSiteChange('components', e.target.value)}
                      placeholder="React, Node.js, Express"
                    />
                    <Form.Text className="text-muted">Frameworks or libraries used</Form.Text>
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Software</Form.Label>
                    <Form.Control
                      type="text"
                      value={humansData.site.software}
                      onChange={(e) => handleSiteChange('software', e.target.value)}
                      placeholder="VS Code, Figma, Photoshop"
                    />
                    <Form.Text className="text-muted">Tools used in development</Form.Text>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Hosting</Form.Label>
                    <Form.Control
                      type="text"
                      value={humansData.site.hosting}
                      onChange={(e) => handleSiteChange('hosting', e.target.value)}
                      placeholder="Vercel, Netlify, AWS"
                    />
                    <Form.Text className="text-muted">Hosting provider</Form.Text>
                  </Form.Group>
                </Col>
              </Row>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Languages</Form.Label>
                    <Form.Control
                      type="text"
                      value={humansData.site.languages}
                      onChange={(e) => handleSiteChange('languages', e.target.value)}
                      placeholder="en-US"
                    />
                    <Form.Text className="text-muted">Primary site language(s)</Form.Text>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Last Update</Form.Label>
                    <Form.Control
                      type="date"
                      value={humansData.site.lastUpdate.replace(/\//g, '-')}
                      onChange={(e) => handleSiteChange('lastUpdate', e.target.value.replace(/-/g, '/'))}
                    />
                    <Form.Text className="text-muted">Date of last update</Form.Text>
                  </Form.Group>
                </Col>
              </Row>
            </Accordion.Body>
          </Accordion.Item>

          {/* Optional Sections - Only visible when advanced mode is enabled */}
          {advancedMode && (
            <>
              <Accordion.Item eventKey="thanks">
                <Accordion.Header>
                  <strong>🙏 THANKS Section</strong>
                </Accordion.Header>
                <Accordion.Body>
                  <Form.Group className="mb-3">
                    <Form.Label>Thanks & Acknowledgments</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={humansData.thanks}
                      onChange={(e) => setHumansData(prev => ({ ...prev, thanks: e.target.value }))}
                      placeholder="Mozilla, Open Source Community, Stack Overflow"
                    />
                    <Form.Text className="text-muted">People, organizations, or resources you&apos;d like to thank</Form.Text>
                  </Form.Group>
                </Accordion.Body>
              </Accordion.Item>

              <Accordion.Item eventKey="purpose">
                <Accordion.Header>
                  <strong>🎯 SITE PURPOSE Section</strong>
                </Accordion.Header>
                <Accordion.Body>
                  <Form.Group className="mb-3">
                    <Form.Label>Site Purpose</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={3}
                      value={humansData.sitePurpose}
                      onChange={(e) => setHumansData(prev => ({ ...prev, sitePurpose: e.target.value }))}
                      placeholder="This website exists to provide tutorials on modern web development."
                    />
                    <Form.Text className="text-muted">Brief description of what your website does</Form.Text>
                  </Form.Group>
                </Accordion.Body>
              </Accordion.Item>
            </>
          )}
        </Accordion>

        <div className="mt-4">
          <Button variant="primary" size="lg" onClick={generateHumansTxt}>
            Generate Humans.txt
          </Button>
        </div>
      </Form>

      <p className="text-muted small">
        Don&apos;t forget to add your humans.txt file to your website&apos;s root directory!
      </p>
    </div>
  );
});

HumansTab.displayName = 'HumansTab';

export default HumansTab; 