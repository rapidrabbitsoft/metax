import { useState } from 'react';
import { Navbar, Nav, NavDropdown, Modal, Form, Button, Alert, Table, Container } from 'react-bootstrap';
import {
  getAllConfigs,
  saveConfig,
  deleteConfig,
  getConfig,
  exportConfigs,
  importConfigs,
  resetConfigs
} from '../utils/configManager';

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleString();
}

const ConfigNavbar = ({ appState, setAppState, currentConfigId, setCurrentConfigId }) => {
  const [configs, setConfigs] = useState(getAllConfigs());
  const [showSaveModal, setShowSaveModal] = useState(false);
  const [showLoadModal, setShowLoadModal] = useState(false);
  const [modalName, setModalName] = useState('');
  const [modalId, setModalId] = useState(null);
  const [error, setError] = useState('');
  const [importing, setImporting] = useState(false);

  const refreshConfigs = () => setConfigs(getAllConfigs());

  const handleNew = () => {
    // Reset to default state
    setAppState({
      advancedMode: false,
      activeTab: 'icons',
      faviconData: {
        iconPath: '/icons',
        iconPrefixName: 'icon',
        selectedSizes: {},
        visibleIconSizes: []
      },
      sharedFields: {
        manifestName: '',
        manifestDescription: '',
        metaDescription: ''
      }
    });
    setCurrentConfigId(null);
  };

  const handleSave = () => {
    if (currentConfigId) {
      // Save to current configuration
      const config = configs.find(c => c.id === currentConfigId);
      if (config) {
        saveConfig(config.name, appState, currentConfigId);
        refreshConfigs();
        return;
      }
    }
    // No current config or config not found, create new
    setModalName('');
    setModalId(null);
    setShowSaveModal(true);
  };

  const handleSaveAs = (id) => {
    const config = configs.find(c => c.id === id);
    setModalName(config ? `${config.name} (copy)` : '');
    setModalId(null); // Always create new
    setShowSaveModal(true);
  };

  const handleModalSave = () => {
    if (!modalName.trim()) {
      setError('Please enter a name.');
      return;
    }
    const newConfigId = saveConfig(modalName.trim(), appState, modalId);
    setCurrentConfigId(newConfigId);
    setShowSaveModal(false);
    setError('');
    refreshConfigs();
  };

  const handleRestore = (id) => {
    const config = getConfig(id);
    if (config) {
      setAppState(config.data);
      setCurrentConfigId(id);
      setShowLoadModal(false);
    }
  };

  const handleDelete = (id) => {
    deleteConfig(id);
    if (currentConfigId === id) {
      setCurrentConfigId(null);
    }
    refreshConfigs();
  };

  const handleExport = () => {
    const data = exportConfigs();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'faviconx-configs.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        importConfigs(event.target.result, true);
        setError('');
        refreshConfigs();
      } catch (err) {
        setError(`Import failed: ${err.message}`);
      }
    };
    reader.readAsText(file);
    setImporting(false);
  };

  const handleReset = () => {
    if (window.confirm('Are you sure you want to delete all saved configurations? This cannot be undone.')) {
      resetConfigs();
      setCurrentConfigId(null);
      refreshConfigs();
    }
  };

  return (
    <>
      <style>
        {`
          .dropdown-right-aligned .dropdown-menu {
            right: 0;
            left: auto;
            max-width: calc(100vw - 20px);
            overflow-x: auto;
          }
          
          .dropdown-right-aligned .dropdown-toggle::after {
            display: none;
          }
          
          .dropdown-right-aligned .dropdown-toggle:focus,
          .dropdown-right-aligned .dropdown-toggle:focus-visible {
            box-shadow: none !important;
            outline: none !important;
          }
          
          .alert-info {
            border: 1px solid #0dcaf0 !important;
            box-shadow: none !important;
          }
        `}
      </style>
      <Navbar bg="light" expand="lg" className="mb-3">
        <Container>
          <Navbar.Brand href="#home">
            <i className="bi bi-palette-fill me-2"></i>
            FaviconX
            {currentConfigId && (
              <span className="ms-2 text-muted small">
                ({configs.find(c => c.id === currentConfigId)?.name})
              </span>
            )}
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav">
            <Nav className="ms-auto">
              <NavDropdown title="Settings" id="config-dropdown" drop="down" className="dropdown-right-aligned">
                <NavDropdown.Item onClick={handleNew}>
                  <i className="bi bi-plus-circle me-2"></i>
                  New Configuration
                </NavDropdown.Item>
                <NavDropdown.Item onClick={handleSave}>
                  <i className="bi bi-save me-2"></i>
                  {currentConfigId ? 'Save Changes' : 'Save Configuration'}
                </NavDropdown.Item>
                {currentConfigId && (
                  <NavDropdown.Item onClick={() => {
                    const config = configs.find(c => c.id === currentConfigId);
                    setModalName(config ? `${config.name} (copy)` : '');
                    setModalId(null);
                    setShowSaveModal(true);
                  }}>
                    <i className="bi bi-files me-2"></i>
                    Clone
                  </NavDropdown.Item>
                )}
                <NavDropdown.Item onClick={() => setShowLoadModal(true)}>
                  <i className="bi bi-folder2-open me-2"></i>
                  Load Configuration
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleExport}>
                  <i className="bi bi-download me-2"></i>
                  Export All
                </NavDropdown.Item>
                <NavDropdown.Item onClick={() => setImporting(true)}>
                  <i className="bi bi-upload me-2"></i>
                  Import
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleReset} className="text-danger">
                  <i className="bi bi-trash me-2"></i>
                  Reset All
                </NavDropdown.Item>
              </NavDropdown>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Save Configuration Modal */}
      <Modal show={showSaveModal} onHide={() => setShowSaveModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>
            {currentConfigId ? 'Save Configuration' : 'Save New Configuration'}
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Configuration Name</Form.Label>
            <Form.Control
              type="text"
              value={modalName}
              onChange={e => setModalName(e.target.value)}
              placeholder={currentConfigId ? 'Enter new name for copy' : 'Enter configuration name'}
            />
          </Form.Group>
          {error && <Alert variant="danger" className="mt-2">{error}</Alert>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowSaveModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleModalSave}>
            {currentConfigId ? 'Clone' : 'Save'}
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Load Configuration Modal */}
      <Modal show={showLoadModal} onHide={() => setShowLoadModal(false)} size="lg">
        <Modal.Header closeButton>
          <Modal.Title>Load Configuration</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          {configs.length === 0 ? (
            <Alert variant="info">No saved configurations found.</Alert>
          ) : (
            <Table striped bordered hover size="sm">
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Last Modified</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {configs.map(cfg => (
                  <tr key={cfg.id}>
                    <td>{cfg.name}</td>
                    <td>{formatDate(cfg.lastModified)}</td>
                    <td>
                      <Button size="sm" variant="success" className="me-2" onClick={() => handleRestore(cfg.id)}>
                        <i className="bi bi-arrow-clockwise me-1"></i>
                        Load
                      </Button>
                      <Button size="sm" variant="info" className="me-2" onClick={() => handleSaveAs(cfg.id)}>
                        <i className="bi bi-files me-1"></i>
                        Clone
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => handleDelete(cfg.id)}>
                        <i className="bi bi-trash me-1"></i>
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </Table>
          )}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowLoadModal(false)}>Close</Button>
        </Modal.Footer>
      </Modal>

      {/* Import File Input (hidden) */}
      {importing && (
        <input 
          type="file" 
          accept="application/json" 
          style={{ display: 'none' }} 
          onChange={handleImport} 
        />
      )}
    </>
  );
};

export default ConfigNavbar; 