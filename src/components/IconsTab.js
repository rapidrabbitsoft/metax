import { useState, useRef, useCallback, useMemo, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Form, Button, Row, Col, Alert, Table, Overlay, Tooltip } from 'react-bootstrap';
import { CSSTransition } from 'react-transition-group';
import JSZip from 'jszip';
import { saveAs } from 'file-saver';

const IconsTab = forwardRef(({ advancedMode, faviconData, setFaviconData }, ref) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [imageDimensions, setImageDimensions] = useState({ width: 0, height: 0 });
  const [iconPath, setIconPath] = useState(faviconData?.iconPath || '/icons');
  const [iconPrefixName, setIconPrefixName] = useState(faviconData?.iconPrefixName || 'icon');
  const [selectedSizes, setSelectedSizes] = useState(faviconData?.selectedSizes || {});
  const [error, setError] = useState('');
  const [showTooltip, setShowTooltip] = useState(false);
  const [tooltipText, setTooltipText] = useState('');
  const [tooltipTarget, setTooltipTarget] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef();

  // Icon specifications with status indicators
  const iconSizes = useMemo(() => [
    { size: 'ICO', filename: '.ico', usage: 'Windows icon format. Contains multiple sizes in one file.', status: 'R' },
    { size: '16×16', filename: '16×16.png', usage: 'Browser tab favicon (classic). Minimum requirement for all browsers.', status: 'R' },
    { size: 'SVG', filename: '.svg', usage: 'Scalable vector format. Perfect for crisp display at any size.', status: 'R' },
    { size: '32×32', filename: '32×32.png', usage: 'High-DPI favicons / pinned tabs. Used on retina screens, tab previews.', status: 'RC' },
    { size: '48×48', filename: '48×48.png', usage: 'Windows .ico format (legacy). Included in .ico bundles.', status: 'O' },
    { size: '64×64', filename: '64×64.png', usage: 'Windows 7+ tile icon (legacy). Rarely used now.', status: 'O' },
    { size: '57×57', filename: '57×57.png', usage: 'iOS 6 (iPhone 1–3) home screen. Deprecated but used for backward compatibility.', status: 'L' },
    { size: '72×72', filename: '72×72.png', usage: 'iOS 6 (iPad). For old iPad models.', status: 'L' },
    { size: '96×96', filename: '96×96.png', usage: 'Android 2.3+ launcher icons (deprecated). Historical support.', status: 'O' },
    { size: '114×114', filename: '114×114.png', usage: 'iPhone Retina (iOS 4–6). Useful for legacy iPhones.', status: 'O' },
    { size: '120×120', filename: '120×120.png', usage: 'iPhone Retina (iOS 7+). Still used on some devices.', status: 'RC' },
    { size: '128×128', filename: '128×128.png', usage: 'Chrome Web Store app icon (legacy). Only needed for Chrome Web Store apps.', status: 'O' },
    { size: '144×144', filename: '144×144.png', usage: 'Windows 8+ tile icon. Required for Microsoft tiles.', status: 'RC' },
    { size: '150×150', filename: '150×150.png', usage: 'Microsoft Teams / Outlook preview. Some Microsoft services prefer this.', status: 'O' },
    { size: '152×152', filename: '152×152.png', usage: 'iPad Retina (iOS 7+). Common for newer iPads.', status: 'RC' },
    { size: '167×167', filename: '167×167.png', usage: 'iPad Pro Retina. Used in newer iPads (Pro).', status: 'RC' },
    { size: '180×180', filename: '180×180.png', usage: 'iOS Safari home screen (iOS 8+). Most used for iPhones and iPads added to home screen.', status: 'R' },
    { size: '192×192', filename: '192×192.png', usage: 'Android Chrome home screen / PWA icon. Must-have for PWAs on Android.', status: 'R' },
    { size: '256×256', filename: '256×256.png', usage: 'Windows & Linux high-res icons. Used by some desktop environments.', status: 'O' },
    { size: '384×384', filename: '384×384.png', usage: 'Android launcher (high-res devices). For high-DPI Android devices.', status: 'O' },
    { size: '512×512', filename: '512×512.png', usage: 'Android splash / PWA install dialog icon. Required by manifest.webmanifest.', status: 'R' },
    { size: '1024×1024', filename: '1024×1024.png', usage: 'iOS App Store icons (for native apps, not web). Not used in web, but can be included for completeness.', status: 'O' },
  ], []);

  // Memoized visible icon sizes
  const visibleIconSizes = useMemo(() => {
    if (advancedMode) {
      return iconSizes;
    }
    return iconSizes.filter(icon => icon.status === 'R');
  }, [advancedMode, iconSizes]);

  // Update favicon data when local state changes
  useEffect(() => {
    if (setFaviconData) {
      setFaviconData(prev => ({
        ...prev,
        iconPath,
        iconPrefixName,
        selectedSizes,
        visibleIconSizes
      }));
    }
  }, [iconPath, iconPrefixName, selectedSizes, visibleIconSizes, setFaviconData]);

  // Update selectedSizes when advancedMode changes
  useEffect(() => {
    if (imagePreview) {
      const newSelectedSizes = { ...selectedSizes };
      visibleIconSizes.forEach(icon => {
        if (!(icon.size in newSelectedSizes)) {
          if (icon.status === 'R') {
            newSelectedSizes[icon.size] = true;
          } else if (icon.status === 'L') {
            newSelectedSizes[icon.size] = false;
          } else {
            newSelectedSizes[icon.size] = true;
          }
        }
      });
      setSelectedSizes(newSelectedSizes);
    }
  }, [advancedMode, visibleIconSizes, imagePreview, selectedSizes]);

  // Tooltip handlers
  const handleImageMouseEnter = useCallback((event, filename) => {
    setTooltipText(filename);
    setTooltipTarget(event.target);
    setShowTooltip(true);
  }, []);

  const handleImageMouseLeave = useCallback(() => {
    setShowTooltip(false);
  }, []);

  // Drag and drop handlers
  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
  }, []);

  // File validation and selection
  const validateFile = useCallback((file) => {
    const validTypes = ['image/svg+xml', 'image/jpeg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      throw new Error('Please select a valid image file (SVG, JPG, or PNG)');
    }

    if (file.size > 5 * 1024 * 1024) {
      throw new Error('File size must be less than 5MB');
    }

    return true;
  }, []);

  const handleFileSelection = useCallback((file) => {
    try {
      validateFile(file);
      setSelectedImage(file);
      setError('');

      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
        
        // Get image dimensions
        const img = new Image();
        img.onload = () => {
          setImageDimensions({ width: img.naturalWidth, height: img.naturalHeight });
        };
        img.src = e.target.result;
        
        // Initialize selectedSizes based on status and visibility
        const defaultSelectedSizes = {};
        visibleIconSizes.forEach(icon => {
          if (icon.status === 'R') {
            defaultSelectedSizes[icon.size] = true;
          } else if (icon.status === 'L') {
            defaultSelectedSizes[icon.size] = false;
          } else {
            defaultSelectedSizes[icon.size] = true;
          }
        });
        setSelectedSizes(defaultSelectedSizes);
      };
      reader.readAsDataURL(file);
    } catch (err) {
      setError(err.message);
    }
  }, [validateFile, visibleIconSizes]);

  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      handleFileSelection(file);
    }
  }, [handleFileSelection]);

  const handleImageSelect = useCallback((event) => {
    const file = event.target.files[0];
    if (!file) return;
    handleFileSelection(file);
  }, [handleFileSelection]);

  // Size selection handlers
  const handleSizeToggle = useCallback((size) => {
    const icon = iconSizes.find(icon => icon.size === size);
    if (icon && icon.status === 'R') {
      return; // Don't allow toggling required fields
    }
    setSelectedSizes(prev => ({
      ...prev,
      [size]: !prev[size]
    }));
  }, [iconSizes]);

  const handleSelectAll = useCallback((checked) => {
    const newSelectedSizes = {};
    
    visibleIconSizes.forEach(icon => {
      if (icon.status === 'R') {
        newSelectedSizes[icon.size] = true;
      } else {
        newSelectedSizes[icon.size] = checked;
      }
    });
    setSelectedSizes(newSelectedSizes);
  }, [visibleIconSizes]);

  // Selection state calculations
  const isAllSelected = useCallback(() => {
    return visibleIconSizes.every(icon => {
      if (icon.status === 'R') return true;
      return selectedSizes[icon.size];
    });
  }, [visibleIconSizes, selectedSizes]);

  const isIndeterminate = useCallback(() => {
    const selectableSizes = visibleIconSizes.filter(icon => icon.status !== 'R');
    const selectedCount = selectableSizes.filter(icon => selectedSizes[icon.size]).length;
    return selectedCount > 0 && selectedCount < selectableSizes.length;
  }, [visibleIconSizes, selectedSizes]);

  // Path validation
  const validateIconPath = useCallback((path) => {
    // Check if it starts with / and contains only valid characters for file paths
    return path.startsWith('/') && /^\/[a-zA-Z0-9/_-]*$/.test(path) && !path.includes('..');
  }, []);

  const handleIconPathChange = useCallback((value) => {
    setIconPath(value);
    if (value && !validateIconPath(value)) {
      setError('Icon path must start with / and contain only letters, numbers, hyphens, underscores, and forward slashes. No parent directory references allowed.');
    } else {
      setError('');
    }
  }, [validateIconPath]);

  // Generate filenames
  const generateFilenames = useCallback(() => {
    return visibleIconSizes.map(icon => {
      // Handle files that are just extensions (SVG, ICO)
      const filename = icon.filename.startsWith('.') 
        ? `${iconPrefixName}${icon.filename}`
        : `${iconPrefixName}-${icon.filename}`;
      
      return {
        ...icon,
        fullFilename: `${iconPath}/${filename}`,
        selected: icon.status === 'R' ? true : selectedSizes[icon.size] || false
      };
    });
  }, [visibleIconSizes, iconPath, iconPrefixName, selectedSizes]);

  // Icon generation
  const generateIcon = useCallback(async (imageSrc, size, filename) => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        let width, height;
        
        if (size === 'SVG') {
          // For SVG, we'll create a 32x32 preview
          width = height = 32;
        } else if (size === 'ICO') {
          // For ICO, we'll create a 16x16 version
          width = height = 16;
        } else {
          [width, height] = size.split('×').map(Number);
        }
        
        canvas.width = width;
        canvas.height = height;
        
        // Clear canvas
        ctx.clearRect(0, 0, width, height);
        
        // Calculate scaling to fit the image within the target dimensions
        const scale = Math.min(width / img.width, height / img.height);
        const scaledWidth = img.width * scale;
        const scaledHeight = img.height * scale;
        
        // Center the image
        const x = (width - scaledWidth) / 2;
        const y = (height - scaledHeight) / 2;
        
        // Draw the image
        ctx.drawImage(img, x, y, scaledWidth, scaledHeight);
        
        // Convert to blob
        canvas.toBlob((blob) => {
          resolve({ blob, filename });
        }, 'image/png');
      };
      
      img.src = imageSrc;
    });
  }, []);

  const handleGenerate = useCallback(async () => {
    if (!selectedImage) {
      setError('Please select an image first');
      return;
    }

    if (!validateIconPath(iconPath)) {
      setError('Please enter a valid icon path');
      return;
    }

    const selectedIcons = visibleIconSizes.filter(icon => {
      if (icon.status === 'R') return true;
      return selectedSizes[icon.size];
    });
    
    if (selectedIcons.length === 0) {
      setError('Please select at least one icon size to generate');
      return;
    }

    setIsGenerating(true);
    setError('');

    try {
      const zip = new JSZip();
      
      // Create the directory structure: favicons/iconPath/
      const zipPath = iconPath.startsWith('/') ? iconPath.slice(1) : iconPath;
      const fullZipPath = `favicons/${zipPath}`;
      
      // Add source image to zip in the specified path
      if (selectedImage) {
        const sourceExtension = selectedImage.name.split('.').pop().toLowerCase();
        const sourceSize = `${imageDimensions.width}x${imageDimensions.height}`;
        const sourceFilename = `${iconPrefixName}-source-${sourceSize}.${sourceExtension}`;
        zip.file(`${fullZipPath}/${sourceFilename}`, selectedImage);
      }
      
      const iconPromises = selectedIcons.map(icon => {
        // Handle files that are just extensions (SVG, ICO)
        const filename = icon.filename.startsWith('.') 
          ? `${iconPrefixName}${icon.filename}`
          : `${iconPrefixName}-${icon.filename}`;
        
        return generateIcon(imagePreview, icon.size, filename);
      });

      const generatedIcons = await Promise.all(iconPromises);
      
      generatedIcons.forEach(({ blob, filename }) => {
        zip.file(`${fullZipPath}/${filename}`, blob);
      });

      const zipBlob = await zip.generateAsync({ type: 'blob' });
      saveAs(zipBlob, 'favicons.zip');
      
    } catch (err) {
      setError(`Error generating icons: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  }, [selectedImage, visibleIconSizes, selectedSizes, generateIcon, imagePreview, iconPrefixName, imageDimensions, validateIconPath, iconPath]);

  const filenames = useMemo(() => generateFilenames(), [generateFilenames]);

  useImperativeHandle(ref, () => ({
    getFilesForDownload: async () => {
      if (!selectedImage || !imagePreview) {
        return [];
      }

      const selectedIcons = visibleIconSizes.filter(icon => {
        if (icon.status === 'R') return true;
        return selectedSizes[icon.size];
      });

      if (selectedIcons.length === 0) {
        return [];
      }

      const files = [];

      // Add source image
      const sourceExtension = selectedImage.name.split('.').pop().toLowerCase();
      const sourceSize = `${imageDimensions.width}x${imageDimensions.height}`;
      const sourceFilename = `${iconPrefixName}-source-${sourceSize}.${sourceExtension}`;
      files.push({
        name: sourceFilename,
        content: selectedImage
      });

      // Generate selected icons
      const iconPromises = selectedIcons.map(async (icon) => {
        const filename = icon.filename.startsWith('.') 
          ? `${iconPrefixName}${icon.filename}`
          : `${iconPrefixName}-${icon.filename}`;
        
        const { blob } = await generateIcon(imagePreview, icon.size, filename);
        return {
          name: filename,
          content: blob
        };
      });

      const generatedIcons = await Promise.all(iconPromises);
      files.push(...generatedIcons);

      return files;
    }
  }));

  return (
    <div className="tab-content fade-in">
      <h3 className="mb-2">
        <i className="bi bi-palette me-2"></i>
        Generate Favicons & Icons
      </h3>
      
      <Alert variant="info" className="mb-4">
        <i className="bi bi-info-circle me-2"></i>
        Upload high-resolution icon images to generate required icons for a website.
      </Alert>
      
      {error && (
        <Alert variant="danger" dismissible onClose={() => setError('')}>
          <i className="bi bi-exclamation-triangle me-2"></i>
          {error}
        </Alert>
      )}

      <Form>
        {/* Image Selection */}
        <Form.Group className="mb-4">
          <Form.Label>
            <i className="bi bi-image me-2"></i>
            Select Source Image
          </Form.Label>
          <div
            className={`drag-drop-zone ${isDragOver ? 'dragover' : ''}`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            aria-label="Upload image file"
          >
            <div className="mb-3">
              <i className={`bi bi-cloud-upload fs-1 ${isDragOver ? 'text-primary' : 'text-muted'}`}></i>
            </div>
            <div className="mb-2">
              <strong className={isDragOver ? 'text-primary' : 'text-dark'}>
                {isDragOver ? 'Drop your image here' : 'Drag & drop an image here'}
              </strong>
            </div>
            <div className="text-muted mb-3">
              or click to browse files
            </div>
            <div className="text-muted small">
              Supported formats: SVG, JPG, PNG (max 5MB)
            </div>
            <Form.Control
              type="file"
              accept=".svg,.jpg,.jpeg,.png"
              onChange={handleImageSelect}
              ref={fileInputRef}
              style={{ display: 'none' }}
            />
          </div>
        </Form.Group>

        {/* Image Preview */}
        {imagePreview && (
          <div className="mb-4">
            <h5>
              <i className="bi bi-eye me-2"></i>
              Source Image Preview:
            </h5>
            <img 
              src={imagePreview} 
              alt="Preview" 
              className="image-preview"
              style={{ maxWidth: '200px', maxHeight: '200px' }}
              onMouseEnter={(e) => {
                const img = e.target;
                setTooltipText(`${img.naturalWidth} × ${img.naturalHeight} pixels`);
                setTooltipTarget(img);
                setShowTooltip(true);
              }}
              onMouseLeave={handleImageMouseLeave}
            />
          </div>
        )}

        {/* Advanced Features */}
        <CSSTransition
          in={advancedMode && imagePreview}
          timeout={300}
          classNames="advanced-fields-container"
          unmountOnExit
          appear={false}
        >
          <div className="mb-4">
            <h5>
              <i className="bi bi-gear me-2"></i>
              Advanced Settings
            </h5>
            <Row>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Icon Path</Form.Label>
                  <Form.Control
                    type="text"
                    value={iconPath}
                    onChange={(e) => handleIconPathChange(e.target.value)}
                    placeholder="/icons"
                  />
                  <Form.Text className="text-muted">
                    Path where icons will be saved (must start with /)
                  </Form.Text>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>Icon Prefix Name</Form.Label>
                  <Form.Control
                    type="text"
                    value={iconPrefixName}
                    onChange={(e) => setIconPrefixName(e.target.value)}
                    placeholder="icon"
                  />
                  <Form.Text className="text-muted">
                    Prefix for generated icon filenames
                  </Form.Text>
                </Form.Group>
              </Col>
            </Row>
          </div>
        </CSSTransition>

        {/* Favicons Size Selection */}
        {imagePreview && (
          <div className="mb-4">
            <h5>
              <i className="bi bi-check2-square me-2"></i>
              Select Favicon Sizes to Generate:
            </h5>
            <div className="favicon-table-container" style={{ 
              maxHeight: '400px', 
              overflow: 'auto',
              border: '1px solid #dee2e6',
              borderRadius: '0.375rem',
              position: 'relative'
            }}>
              <Table bordered className="mb-0 favicon-table">
                <thead className="table-primary sticky-header">
                  <tr>
                    <th width="50" className="text-center align-middle">
                      <Form.Check
                        type="checkbox"
                        checked={isAllSelected()}
                        ref={(input) => {
                          if (input) input.indeterminate = isIndeterminate();
                        }}
                        onChange={(e) => handleSelectAll(e.target.checked)}
                        style={{ transform: 'scale(1.2)' }}
                        className="d-flex justify-content-center"
                        aria-label="Select all icon sizes"
                      />
                    </th>
                    <th width="100">Preview</th>
                    <th>Used For</th>
                  </tr>
                </thead>
                <tbody>
                  {filenames.map((icon) => (
                    <tr key={icon.size}>
                      <td className="text-center align-middle">
                        <Form.Check
                          type="checkbox"
                          checked={icon.selected}
                          onChange={() => handleSizeToggle(icon.size)}
                          disabled={icon.status === 'R'}
                          style={{ transform: 'scale(1.2)' }}
                          className="d-flex justify-content-center"
                          aria-label={`Select ${icon.size} icon`}
                        />
                      </td>
                      <td>
                        <img 
                          src={imagePreview} 
                          alt={`${icon.size} preview`}
                          className="image-preview"
                          title={`${icon.fullFilename}`}
                          style={{
                            width: icon.size.includes('×') ? `${parseInt(icon.size.split('×')[0])}px` : 
                                   icon.size === 'SVG' ? '32px' : '16px',
                            height: icon.size.includes('×') ? `${parseInt(icon.size.split('×')[1])}px` : 
                                    icon.size === 'SVG' ? '32px' : '16px',
                            objectFit: 'contain',
                            backgroundColor: '#f8f9fa',
                            cursor: 'help'
                          }}
                          onMouseEnter={(e) => handleImageMouseEnter(e, icon.fullFilename)}
                          onMouseLeave={handleImageMouseLeave}
                        />
                        <div className="mt-1">
                          <small className="text-muted">{icon.size}</small>
                          {icon.status === 'R' && <span className="text-danger ms-2">(Required)</span>}
                          {icon.status === 'RC' && <span className="text-warning ms-2">(Recommended)</span>}
                          {icon.status === 'L' && <span className="text-muted ms-2">(Legacy)</span>}
                          {icon.status === 'O' && <span className="text-info ms-2">(Optional)</span>}
                        </div>
                      </td>
                      <td>{icon.usage}</td>
                    </tr>
                  ))}
                </tbody>
              </Table>
            </div>
          </div>
        )}

        {/* Generate Button */}
        {imagePreview && (
          <div className="d-grid gap-2 d-md-flex justify-content-md-end">
            <Button 
              variant="primary" 
              size="lg" 
              onClick={handleGenerate}
              disabled={isGenerating || !selectedImage || Object.keys(selectedSizes).filter(key => selectedSizes[key]).length === 0}
              className="px-4"
            >
              {isGenerating ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                  Generating...
                </>
              ) : (
                <>
                  <i className="bi bi-download me-2"></i>
                  Generate Favicons
                </>
              )}
            </Button>
          </div>
        )}
      </Form>

      {/* Tooltip Overlay */}
      <Overlay
        target={tooltipTarget}
        show={showTooltip}
        placement="right"
      >
        <Tooltip id="image-tooltip">
          {tooltipText}
        </Tooltip>
      </Overlay>
    </div>
  );
});

IconsTab.displayName = 'IconsTab';

export default IconsTab; 