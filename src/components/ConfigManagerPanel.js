import { useState } from 'react';
import { Modal, Form, Button, Alert, Table, Container } from 'react-bootstrap';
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

const ConfigManagerPanel = ({ appState, setAppState }) => {
  const [configs, setConfigs] = useState(getAllConfigs());
  const [showModal, setShowModal] = useState(false);
  const [modalName, setModalName] = useState('');
  const [modalId, setModalId] = useState(null);
  const [error, setError] = useState('');
  const [importing, setImporting] = useState(false);

  const refreshConfigs = () => setConfigs(getAllConfigs());

  const handleSave = () => {
    setModalName('');
    setModalId(null);
    setShowModal(true);
  };

  const handleSaveAs = (id) => {
    const config = configs.find(c => c.id === id);
    setModalName(config ? `${config.name} (copy)` : '');
    setModalId(null); // Always create new
    setShowModal(true);
  };

  const handleModalSave = () => {
    if (!modalName.trim()) {
      setError('Please enter a name.');
      return;
    }
    saveConfig(modalName.trim(), appState, modalId);
    setShowModal(false);
    setError('');
    refreshConfigs();
  };

  const handleRestore = (id) => {
    const config = getConfig(id);
    if (config) {
      setAppState(config.data);
    }
  };

  const handleDelete = (id) => {
    deleteConfig(id);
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
      refreshConfigs();
    }
  };

  return (
    <div className="config-manager-panel mt-4">
      <h4>Saved Configurations</h4>
      <div className="mb-2">
        <Button variant="primary" onClick={handleSave} className="me-2">Save Configuration</Button>
        <Button variant="secondary" onClick={handleExport} className="me-2">Export All</Button>
        <Button variant="secondary" onClick={() => setImporting(true)} className="me-2">Import</Button>
        <Button variant="danger" onClick={handleReset}>Reset All</Button>
        {importing && (
          <input type="file" accept="application/json" style={{ display: 'inline', marginLeft: 8 }} onChange={handleImport} />
        )}
      </div>
      {error && <Alert variant="danger">{error}</Alert>}
      <Table striped bordered hover size="sm">
        <thead>
          <tr>
            <th>Name</th>
            <th>Last Modified</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {configs.length === 0 ? (
            <tr><td colSpan={3} className="text-center">No saved configurations</td></tr>
          ) : configs.map(cfg => (
            <tr key={cfg.id}>
              <td>{cfg.name}</td>
              <td>{formatDate(cfg.lastModified)}</td>
              <td>
                <Button size="sm" variant="success" className="me-2" onClick={() => handleRestore(cfg.id)}>Restore</Button>
                <Button size="sm" variant="info" className="me-2" onClick={() => handleSaveAs(cfg.id)}>Save As</Button>
                <Button size="sm" variant="danger" onClick={() => handleDelete(cfg.id)}>Delete</Button>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      <Modal show={showModal} onHide={() => setShowModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Save Configuration</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form.Group>
            <Form.Label>Configuration Name</Form.Label>
            <Form.Control
              type="text"
              value={modalName}
              onChange={e => setModalName(e.target.value)}
            />
          </Form.Group>
          {error && <Alert variant="danger" className="mt-2">{error}</Alert>}
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowModal(false)}>Cancel</Button>
          <Button variant="primary" onClick={handleModalSave}>Save</Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
};

export default ConfigManagerPanel; 