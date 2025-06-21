import { useState } from 'react';
import { Button, Card, Row, Col } from 'react-bootstrap';
import { 
  HomeIcon, 
  CogIcon, 
  UserIcon, 
  HeartIcon, 
  StarIcon, 
  BoltIcon,
  GlobeAltIcon,
  ShoppingCartIcon,
  CameraIcon,
  MusicalNoteIcon,
  BookOpenIcon,
  CodeBracketIcon,
  ChartBarIcon,
  EnvelopeIcon,
  PhoneIcon,
  MapPinIcon,
  CalendarIcon,
  ClockIcon,
  DocumentTextIcon,
  FolderIcon
} from '@heroicons/react/24/outline';

const SampleIcons = ({ onIconSelect }) => {
  const sampleIcons = [
    { name: 'Home', icon: HomeIcon, category: 'General' },
    { name: 'Settings', icon: CogIcon, category: 'General' },
    { name: 'User', icon: UserIcon, category: 'General' },
    { name: 'Heart', icon: HeartIcon, category: 'General' },
    { name: 'Star', icon: StarIcon, category: 'General' },
    { name: 'Lightning', icon: BoltIcon, category: 'General' },
    { name: 'Globe', icon: GlobeAltIcon, category: 'Business' },
    { name: 'Shopping Cart', icon: ShoppingCartIcon, category: 'Business' },
    { name: 'Camera', icon: CameraIcon, category: 'Media' },
    { name: 'Music', icon: MusicalNoteIcon, category: 'Media' },
    { name: 'Book', icon: BookOpenIcon, category: 'Education' },
    { name: 'Code', icon: CodeBracketIcon, category: 'Technology' },
    { name: 'Chart', icon: ChartBarIcon, category: 'Business' },
    { name: 'Email', icon: EnvelopeIcon, category: 'Communication' },
    { name: 'Phone', icon: PhoneIcon, category: 'Communication' },
    { name: 'Location', icon: MapPinIcon, category: 'General' },
    { name: 'Calendar', icon: CalendarIcon, category: 'General' },
    { name: 'Clock', icon: ClockIcon, category: 'General' },
    { name: 'Document', icon: DocumentTextIcon, category: 'General' },
    { name: 'Folder', icon: FolderIcon, category: 'General' }
  ];

  const categories = [...new Set(sampleIcons.map(icon => icon.category))];

  const handleIconClick = (iconData) => {
    // Convert Heroicon to SVG string
    const IconComponent = iconData.icon;
    const svgString = `<svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-6 h-6">
      ${IconComponent({}).props.children}
    </svg>`;
    
    // Create a blob and file from the SVG
    const blob = new Blob([svgString], { type: 'image/svg+xml' });
    const file = new File([blob], `${iconData.name.toLowerCase().replace(' ', '-')}.svg`, { type: 'image/svg+xml' });
    
    onIconSelect(file);
  };

  return (
    <div className="mb-4">
      <h6 className="mb-3">Sample Icons (Heroicons)</h6>
      <div className="row g-2">
        {categories.map(category => (
          <div key={category} className="col-12">
            <small className="text-muted d-block mb-2">{category}</small>
            <div className="d-flex flex-wrap gap-2 mb-3">
              {sampleIcons
                .filter(icon => icon.category === category)
                .map((iconData, index) => {
                  const IconComponent = iconData.icon;
                  return (
                    <button
                      key={index}
                      className="btn btn-outline-secondary btn-sm d-flex align-items-center gap-2"
                      onClick={() => handleIconClick(iconData)}
                      title={`Use ${iconData.name} icon`}
                    >
                      <IconComponent style={{ width: '16px', height: '16px' }} />
                      {iconData.name}
                    </button>
                  );
                })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SampleIcons; 