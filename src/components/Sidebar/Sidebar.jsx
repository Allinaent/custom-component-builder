import { useState } from 'react';
import { useComponent } from '../../context/ComponentContext';
import LayoutSection from './sections/LayoutSection';
import StyleSection from './sections/StyleSection';
import ImageSection from './sections/ImageSection';
import TextSection from './sections/TextSection';
import AnimationSection from './sections/AnimationSection';
import './Sidebar.css';

const sections = [
  { id: 'layout', name: 'Layout', icon: 'FaThLarge' },
  { id: 'style', name: 'Style', icon: 'FaPaintBrush' },
  { id: 'image', name: 'Image', icon: 'FaImage' },
  { id: 'text', name: 'Text', icon: 'FaFont' },
  { id: 'animation', name: 'Animation', icon: 'FaMagic' },
];

function Sidebar() {
  const { currentComponent, setCurrentComponent, componentsList, resetStyles } = useComponent();
  const [activeSection, setActiveSection] = useState('layout');

  const handleResetAll = () => {
    resetStyles();
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'layout':
        return <LayoutSection />;
      case 'style':
        return <StyleSection />;
      case 'image':
        return <ImageSection />;
      case 'text':
        return <TextSection />;
      case 'animation':
        return <AnimationSection />;
      default:
        return <LayoutSection />;
    }
  };

  return (
    <aside className="sidebar">
      <div className="sidebar-header">
        <h2>Component Builder</h2>
        <p className="subtitle">自定义您的组件</p>
      </div>

      <div className="component-selector">
        <label>选择组件类型</label>
        <div className="component-grid">
          {componentsList.map((comp) => (
            <button
              key={comp.id}
              className={`component-btn ${currentComponent === comp.id ? 'active' : ''}`}
              onClick={() => setCurrentComponent(comp.id)}
            >
              <span className="component-icon">{comp.icon}</span>
              <span className="component-name">{comp.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="section-tabs">
        {sections.map((section) => (
          <button
            key={section.id}
            className={`section-tab ${activeSection === section.id ? 'active' : ''}`}
            onClick={() => setActiveSection(section.id)}
          >
            {section.name}
          </button>
        ))}
      </div>

      <div className="section-content">
        {renderSection()}
      </div>

      <div className="sidebar-footer">
        <button className="reset-btn" onClick={handleResetAll}>
          重置所有设置
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
