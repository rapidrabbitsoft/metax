import { useState, useRef, forwardRef, useImperativeHandle } from 'react';
import { Form, Button, Alert, Row, Col, Card, ProgressBar } from 'react-bootstrap';

const screenshotSpecs = [
  // Apple
  { platform: 'Apple', device: 'iPhone 6.7"', size: '1290x2796', required: true },
  { platform: 'Apple', device: 'iPhone 6.5"', size: '1242x2688', required: true },
  { platform: 'Apple', device: 'iPhone 5.5"', size: '1242x2208', required: true },
  { platform: 'Apple', device: 'iPad Pro 12.9"', size: '2048x2732', required: true },
  { platform: 'Apple', device: 'iPad Pro 11"', size: '1668x2388', required: true },
  { platform: 'Apple', device: 'iPad 10.2"', size: '1620x2160', required: true },
  { platform: 'Apple', device: 'Mac', size: 'Variable', required: false },
  { platform: 'Apple', device: 'Apple Watch', size: '368x448', required: false },
  { platform: 'Apple', device: 'Apple Watch', size: '312x390', required: false },
  { platform: 'Apple', device: 'Apple TV', size: '1920x1080', required: false },
  // Android
  { platform: 'Android', device: 'Phone', size: '1080x1920', required: true },
  { platform: 'Android', device: 'Tablet 7"', size: '800x1280', required: false },
  { platform: 'Android', device: 'Tablet 10"', size: '1280x800', required: false },
  { platform: 'Android', device: 'Android TV', size: '1280x720', required: false },
  { platform: 'Android', device: 'Wear OS', size: '384x384', required: false },
];

const ScreenshotsTab = forwardRef((props, ref) => {
  const [sourceImage, setSourceImage] = useState(null);
  const [androidSourceImage, setAndroidSourceImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [androidImagePreview, setAndroidImagePreview] = useState(null);
  const [devicePreviews, setDevicePreviews] = useState({});
  const [androidDevicePreviews, setAndroidDevicePreviews] = useState({});
  const [error, setError] = useState('');
  const [isDragOver, setIsDragOver] = useState(false);
  const [isAndroidDragOver, setIsAndroidDragOver] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef();
  const androidFileInputRef = useRef();

  const handlePreviewClick = () => {
    // This function can be used to handle preview clicks if needed
    // For now, it's just a placeholder
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      handleFileSelection(file);
    }
  };

  const handleAndroidDragOver = (e) => {
    e.preventDefault();
    setIsAndroidDragOver(true);
  };

  const handleAndroidDragLeave = (e) => {
    e.preventDefault();
    setIsAndroidDragOver(false);
  };

  const handleAndroidDrop = (e) => {
    e.preventDefault();
    setIsAndroidDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      const file = files[0];
      handleAndroidFileSelection(file);
    }
  };

  const handleFileSelection = (file) => {
    // Validate file type
    const validTypes = ['image/svg+xml', 'image/jpeg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      setError('Please select a valid image file (SVG, JPG, or PNG)');
      return;
    }

    // Validate file size (max 10MB for source image)
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    setSourceImage(file);
    setError('');

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
      generateDevicePreviews(e.target.result, 'Apple');
    };
    reader.readAsDataURL(file);
  };

  const handleAndroidFileSelection = (file) => {
    // Validate file type
    const validTypes = ['image/svg+xml', 'image/jpeg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      setError('Please select a valid image file (SVG, JPG, or PNG)');
      return;
    }

    // Validate file size (max 10MB for source image)
    if (file.size > 10 * 1024 * 1024) {
      setError('File size must be less than 10MB');
      return;
    }

    setAndroidSourceImage(file);
    setError('');

    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setAndroidImagePreview(e.target.result);
      generateDevicePreviews(e.target.result, 'Android');
    };
    reader.readAsDataURL(file);
  };

  const handleImageSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    handleFileSelection(file);
  };

  const handleAndroidImageSelect = (event) => {
    const file = event.target.files[0];
    if (!file) return;
    handleAndroidFileSelection(file);
  };

  const generateDevicePreviews = (imageSrc, platform) => {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      const previews = {};
      
      screenshotSpecs.filter(spec => spec.platform === platform).forEach(spec => {
        const [width, height] = spec.size.split('x').map(Number);
        
        // Create a smaller preview (max 150px for display)
        const maxPreviewSize = 150;
        const scale = Math.min(maxPreviewSize / width, maxPreviewSize / height);
        const previewWidth = Math.round(width * scale);
        const previewHeight = Math.round(height * scale);
        
        // Set canvas size for preview
        canvas.width = previewWidth;
        canvas.height = previewHeight;
        
        // Clear canvas
        ctx.clearRect(0, 0, previewWidth, previewHeight);
        
        // Calculate scaling to fit the image within the target dimensions
        const imageScale = Math.min(width / img.width, height / img.height);
        const scaledWidth = img.width * imageScale;
        const scaledHeight = img.height * imageScale;
        
        // Scale to preview size
        const previewScaledWidth = scaledWidth * scale;
        const previewScaledHeight = scaledHeight * scale;
        
        // Center the image
        const x = (previewWidth - previewScaledWidth) / 2;
        const y = (previewHeight - previewScaledHeight) / 2;
        
        // Draw the image
        ctx.drawImage(img, x, y, previewScaledWidth, previewScaledHeight);
        
        // Convert to data URL for preview
        const previewDataUrl = canvas.toDataURL('image/png');
        previews[`${spec.platform}-${spec.device}-${spec.size}`] = {
          dataUrl: previewDataUrl,
          originalSize: { width, height },
          previewSize: { width: previewWidth, height: previewHeight }
        };
      });
      
      if (platform === 'Apple') {
        setDevicePreviews(previews);
      } else {
        setAndroidDevicePreviews(previews);
      }
    };
    
    img.src = imageSrc;
  };

  const generateScreenshots = async () => {
    if (!sourceImage && !androidSourceImage) {
      setError('Please select at least one source image (Apple or Android)');
      return;
    }

    setIsGenerating(true);
    
    try {
      const generatedScreenshots = [];
      
      // Generate Apple screenshots
      if (sourceImage) {
        const appleSpecs = screenshotSpecs.filter(spec => spec.platform === 'Apple' && spec.required);
        await generatePlatformScreenshots(imagePreview, appleSpecs, 'Apple', generatedScreenshots);
      }
      
      // Generate Android screenshots
      if (androidSourceImage) {
        const androidSpecs = screenshotSpecs.filter(spec => spec.platform === 'Android' && spec.required);
        await generatePlatformScreenshots(androidImagePreview, androidSpecs, 'Android', generatedScreenshots);
      }
      
      // Download all screenshots
      downloadScreenshots(generatedScreenshots);
      
    } catch (err) {
      setError(`Error generating screenshots: ${err.message}`);
    } finally {
      setIsGenerating(false);
    }
  };

  const generatePlatformScreenshots = (imageSrc, specs, platform, generatedScreenshots) => {
    return new Promise((resolve) => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      img.onload = () => {
        specs.forEach((spec) => {
          const [width, height] = spec.size.split('x').map(Number);
          
          // Set canvas size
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
            const filename = `${spec.platform.toLowerCase()}-${spec.device.replace(/[^a-zA-Z0-9]/g, '-')}-${spec.size}.png`;
            generatedScreenshots.push({ blob, filename, spec });
            
            // If this is the last screenshot for this platform, resolve
            if (generatedScreenshots.length === specs.length) {
              resolve();
            }
          }, 'image/png');
        });
      };
      
      img.src = imageSrc;
    });
  };

  const downloadScreenshots = (screenshots) => {
    // Create a zip file or download each individually
    screenshots.forEach(({ blob, filename }) => {
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.click();
      URL.revokeObjectURL(url);
    });
  };

  useImperativeHandle(ref, () => ({
    getFilesForDownload: async () => {
      if (!sourceImage && !androidSourceImage) {
        return [];
      }

      const generatedScreenshots = [];
      
      // Generate Apple screenshots
      if (sourceImage) {
        const appleSpecs = screenshotSpecs.filter(spec => spec.platform === 'Apple' && spec.required);
        await generatePlatformScreenshots(imagePreview, appleSpecs, 'Apple', generatedScreenshots);
      }
      
      // Generate Android screenshots
      if (androidSourceImage) {
        const androidSpecs = screenshotSpecs.filter(spec => spec.platform === 'Android' && spec.required);
        await generatePlatformScreenshots(androidImagePreview, androidSpecs, 'Android', generatedScreenshots);
      }

      return generatedScreenshots.map(({ blob, filename }) => ({
        name: filename,
        content: blob
      }));
    }
  }));

  const requiredCount = screenshotSpecs.filter(spec => spec.required).length;
  const appleRequiredCount = screenshotSpecs.filter(spec => spec.platform === 'Apple' && spec.required).length;
  const androidRequiredCount = screenshotSpecs.filter(spec => spec.platform === 'Android' && spec.required).length;

  return (
    <div className="tab-content">
      <h3>App Store & Play Store Screenshots</h3>
      <Alert variant="info">
        Upload high-resolution images to generate screenshots for all required device sizes. 
        You can use separate images for Apple and Android platforms.
      </Alert>
      
      {error && <Alert variant="danger" dismissible onClose={() => setError('')}>{error}</Alert>}

      <Form>
        {/* Apple Image Upload */}
        <Form.Group className="mb-4">
          <Form.Label>Apple Source Image</Form.Label>
          <div
            className={`border-3 border-dashed rounded p-4 text-center ${
              isDragOver 
                ? 'border-primary bg-primary bg-opacity-10' 
                : 'border-secondary'
            }`}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            style={{
              transition: 'all 0.2s ease-in-out',
              cursor: 'pointer',
              minHeight: '120px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: '3px',
              borderStyle: 'dashed'
            }}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="mb-3">
              <i className={`bi bi-cloud-upload fs-1 ${isDragOver ? 'text-primary' : 'text-muted'}`}></i>
            </div>
            <div className="mb-2">
              <strong className={isDragOver ? 'text-primary' : 'text-dark'}>
                {isDragOver ? 'Drop your Apple image here' : 'Drag & drop Apple image here'}
              </strong>
            </div>
            <div className="text-muted mb-3">
              or click to browse files
            </div>
            <div className="text-muted small">
              Recommended: 2048x2732 or larger (PNG, JPG, SVG, max 10MB)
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

        {/* Apple Image Preview */}
        {imagePreview && (
          <div className="mb-4">
            <h5>Apple Source Image Preview:</h5>
            <img 
              src={imagePreview} 
              alt="Apple Preview" 
              style={{ maxWidth: '300px', maxHeight: '300px', border: '1px solid #dee2e6' }}
              className="mb-3"
            />
          </div>
        )}

        {/* Screenshot Requirements */}
        <div className="mb-4">
          <h5>Required Screenshots ({appleRequiredCount}):</h5>
          <Card className="mb-3">
            <Card.Header><strong>Apple Screenshots</strong></Card.Header>
            <Card.Body>
              <Row>
                {screenshotSpecs.filter(spec => spec.platform === 'Apple' && spec.required).map(spec => {
                  const previewKey = `${spec.platform}-${spec.device}-${spec.size}`;
                  const preview = devicePreviews[previewKey];
                  return (
                    <Col md={6} key={`${spec.device}-${spec.size}`} className="mb-3">
                      <div className="d-flex align-items-center">
                        {preview && (
                          <div className="me-3">
                            <div 
                              className="screenshot-preview-container"
                              onClick={handlePreviewClick}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handlePreviewClick();
                                }
                              }}
                              role="button"
                              tabIndex={0}
                              aria-label="Click to download screenshot"
                            >
                              <img 
                                src={preview.dataUrl} 
                                alt={`${spec.device} preview`}
                                style={{ 
                                  width: preview.previewSize.width, 
                                  height: preview.previewSize.height,
                                  border: '1px solid #dee2e6',
                                  borderRadius: '4px'
                                }}
                              />
                            </div>
                          </div>
                        )}
                        <div>
                          <div className="fw-bold">{spec.device}</div>
                          <div className="text-muted small">{spec.size}</div>
                          <div className="text-success small">
                            <i className="bi bi-check-circle me-1"></i>
                            Required
                          </div>
                        </div>
                      </div>
                    </Col>
                  );
                })}
              </Row>
            </Card.Body>
          </Card>
        </div>

        {/* Apple Optional Screenshots */}
        <div className="mb-4">
          <h5>Apple Optional Screenshots:</h5>
          <Card className="mb-3">
            <Card.Header><strong>Apple Optional</strong></Card.Header>
            <Card.Body>
              <Row>
                {screenshotSpecs.filter(spec => spec.platform === 'Apple' && !spec.required).map(spec => (
                  <Col md={6} key={`${spec.device}-${spec.size}`} className="mb-2">
                    <div className="d-flex align-items-center">
                      <div className="me-3">
                        <div className="fw-bold">{spec.device}</div>
                        <div className="text-muted small">{spec.size}</div>
                      </div>
                      <div className="ms-auto">
                        <i className="bi bi-plus-circle text-muted"></i>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        </div>

        {/* Android Image Upload */}
        <Form.Group className="mb-4">
          <Form.Label>Android Source Image</Form.Label>
          <div
            className={`border-3 border-dashed rounded p-4 text-center ${
              isAndroidDragOver 
                ? 'border-success bg-success bg-opacity-10' 
                : 'border-secondary'
            }`}
            onDragOver={handleAndroidDragOver}
            onDragLeave={handleAndroidDragLeave}
            onDrop={handleAndroidDrop}
            style={{
              transition: 'all 0.2s ease-in-out',
              cursor: 'pointer',
              minHeight: '120px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              borderWidth: '3px',
              borderStyle: 'dashed'
            }}
            onClick={() => androidFileInputRef.current?.click()}
          >
            <div className="mb-3">
              <i className={`bi bi-cloud-upload fs-1 ${isAndroidDragOver ? 'text-success' : 'text-muted'}`}></i>
            </div>
            <div className="mb-2">
              <strong className={isAndroidDragOver ? 'text-success' : 'text-dark'}>
                {isAndroidDragOver ? 'Drop your Android image here' : 'Drag & drop Android image here'}
              </strong>
            </div>
            <div className="text-muted mb-3">
              or click to browse files
            </div>
            <div className="text-muted small">
              Recommended: 1080x1920 or larger (PNG, JPG, SVG, max 10MB)
            </div>
            <Form.Control
              type="file"
              accept=".svg,.jpg,.jpeg,.png"
              onChange={handleAndroidImageSelect}
              ref={androidFileInputRef}
              style={{ display: 'none' }}
            />
          </div>
        </Form.Group>

        {/* Android Image Preview */}
        {androidImagePreview && (
          <div className="mb-4">
            <h5>Android Source Image Preview:</h5>
            <img 
              src={androidImagePreview} 
              alt="Android Preview" 
              style={{ maxWidth: '300px', maxHeight: '300px', border: '1px solid #dee2e6' }}
              className="mb-3"
            />
          </div>
        )}

        {/* Android Required Screenshots */}
        <div className="mb-4">
          <h5>Android Required Screenshots ({androidRequiredCount}):</h5>
          <Card className="mb-3">
            <Card.Header><strong>Android Screenshots</strong></Card.Header>
            <Card.Body>
              <Row>
                {screenshotSpecs.filter(spec => spec.platform === 'Android' && spec.required).map(spec => {
                  const previewKey = `${spec.platform}-${spec.device}-${spec.size}`;
                  const preview = androidDevicePreviews[previewKey];
                  return (
                    <Col md={6} key={`${spec.device}-${spec.size}`} className="mb-3">
                      <div className="d-flex align-items-center">
                        {preview && (
                          <div className="me-3">
                            <div 
                              className="screenshot-preview-container"
                              onClick={handlePreviewClick}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter' || e.key === ' ') {
                                  e.preventDefault();
                                  handlePreviewClick();
                                }
                              }}
                              role="button"
                              tabIndex={0}
                              aria-label="Click to download screenshot"
                            >
                              <img 
                                src={preview.dataUrl} 
                                alt={`${spec.device} preview`}
                                style={{ 
                                  width: preview.previewSize.width, 
                                  height: preview.previewSize.height,
                                  border: '1px solid #dee2e6',
                                  borderRadius: '4px'
                                }}
                              />
                            </div>
                          </div>
                        )}
                        <div>
                          <div className="fw-bold">{spec.device}</div>
                          <div className="text-muted small">{spec.size}</div>
                          <div className="text-success small">
                            <i className="bi bi-check-circle me-1"></i>
                            Required
                          </div>
                        </div>
                      </div>
                    </Col>
                  );
                })}
              </Row>
            </Card.Body>
          </Card>
        </div>

        {/* Android Optional Screenshots */}
        <div className="mb-4">
          <h5>Android Optional Screenshots:</h5>
          <Card className="mb-3">
            <Card.Header><strong>Android Optional</strong></Card.Header>
            <Card.Body>
              <Row>
                {screenshotSpecs.filter(spec => spec.platform === 'Android' && !spec.required).map(spec => (
                  <Col md={6} key={`${spec.device}-${spec.size}`} className="mb-2">
                    <div className="d-flex align-items-center">
                      <div className="me-3">
                        <div className="fw-bold">{spec.device}</div>
                        <div className="text-muted small">{spec.size}</div>
                      </div>
                      <div className="ms-auto">
                        <i className="bi bi-plus-circle text-muted"></i>
                      </div>
                    </div>
                  </Col>
                ))}
              </Row>
            </Card.Body>
          </Card>
        </div>

        {/* Generate Button */}
        {(sourceImage || androidSourceImage) && (
          <div className="mt-4">
            <Button 
              variant="primary" 
              size="lg" 
              onClick={generateScreenshots}
              disabled={isGenerating}
            >
              {isGenerating ? 'Generating Screenshots...' : `Generate ${requiredCount} Screenshots`}
            </Button>
            {isGenerating && (
              <div className="mt-3">
                <ProgressBar animated now={100} />
                <small className="text-muted">Creating screenshots for all required device sizes...</small>
              </div>
            )}
          </div>
        )}
      </Form>
    </div>
  );
});

ScreenshotsTab.displayName = 'ScreenshotsTab';

export default ScreenshotsTab; 