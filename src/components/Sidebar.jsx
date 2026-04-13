import { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import ColorPicker from './ColorPicker';
import ImageUpload from './ImageUpload';

const Sidebar = ({ state, handlers }) => {
  const [expandedSections, setExpandedSections] = useState({
    layout: true,
    style: true,
    image: false,
    text: true,
    animation: false,
  });

  const location = useLocation();

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const SectionHeader = ({ title, section, icon }) => (
    <button
      type="button"
      className="section-header"
      onClick={() => toggleSection(section)}
      aria-expanded={expandedSections[section]}
    >
      <span>{icon} {title}</span>
      <span className="toggle-icon">{expandedSections[section] ? '−' : '+'}</span>
    </button>
  );

  const SliderControl = ({ label, value, onChange, min, max, unit = 'px' }) => (
    <div className="control-group">
      <label className="control-label">
        {label}: {value}{unit}
      </label>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="slider"
        aria-label={label}
      />
    </div>
  );

  const SelectControl = ({ label, value, onChange, options }) => (
    <div className="control-group">
      <label className="control-label">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="select-input"
        aria-label={label}
      >
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );

  const navItems = [
    { path: '/', label: '📦 Card Component', exact: true },
    { path: '/button', label: '🔘 Button Component' },
    { path: '/text-editor', label: '📝 Text Editor' },
  ];

  return (
    <aside className="sidebar" role="complementary" aria-label="Component Customization Panel">
      <div className="sidebar-header">
        <h2>🎨 Component Builder</h2>
        <p className="sidebar-subtitle">Customize your components</p>
      </div>

      <nav className="sidebar-nav" aria-label="Component Navigation">
        {navItems.map(item => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.exact}
            className={({ isActive }) => 
              isActive ? 'nav-link active' : 'nav-link'
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-content">
        <div className={`section ${expandedSections.layout ? 'expanded' : ''}`}>
          <SectionHeader title="Layout" section="layout" icon="📐" />
          {expandedSections.layout && (
            <div className="section-content">
              <h4 className="subgroup-title">Margin</h4>
              <SliderControl label="Top" value={state.layout.marginTop} onChange={(v) => handlers.updateLayout('marginTop', v)} min={0} max={100} />
              <SliderControl label="Bottom" value={state.layout.marginBottom} onChange={(v) => handlers.updateLayout('marginBottom', v)} min={0} max={100} />
              <SliderControl label="Left" value={state.layout.marginLeft} onChange={(v) => handlers.updateLayout('marginLeft', v)} min={0} max={100} />
              <SliderControl label="Right" value={state.layout.marginRight} onChange={(v) => handlers.updateLayout('marginRight', v)} min={0} max={100} />
              
              <h4 className="subgroup-title">Padding</h4>
              <SliderControl label="Top" value={state.layout.paddingTop} onChange={(v) => handlers.updateLayout('paddingTop', v)} min={0} max={100} />
              <SliderControl label="Bottom" value={state.layout.paddingBottom} onChange={(v) => handlers.updateLayout('paddingBottom', v)} min={0} max={100} />
              <SliderControl label="Left" value={state.layout.paddingLeft} onChange={(v) => handlers.updateLayout('paddingLeft', v)} min={0} max={100} />
              <SliderControl label="Right" value={state.layout.paddingRight} onChange={(v) => handlers.updateLayout('paddingRight', v)} min={0} max={100} />

              <h4 className="subgroup-title">Dimensions</h4>
              <SliderControl label="Width (%)" value={state.layout.width === '100%' ? 100 : parseInt(state.layout.width)} onChange={(v) => handlers.updateLayout('width', v === 100 ? '100%' : `${v}%`)} min={10} max={100} unit="%" />
            </div>
          )}
        </div>

        <div className={`section ${expandedSections.style ? 'expanded' : ''}`}>
          <SectionHeader title="Style" section="style" icon="🎨" />
          {expandedSections.style && (
            <div className="section-content">
              <ColorPicker
                label="Background Color"
                value={state.style.backgroundColor}
                onChange={(v) => handlers.updateStyle('backgroundColor', v)}
              />
              <SliderControl label="Border Radius" value={state.style.borderRadius} onChange={(v) => handlers.updateStyle('borderRadius', v)} min={0} max={50} />
              <SliderControl label="Border Width" value={state.style.borderWidth} onChange={(v) => handlers.updateStyle('borderWidth', v)} min={0} max={10} />
              <ColorPicker
                label="Border Color"
                value={state.style.borderColor}
                onChange={(v) => handlers.updateStyle('borderColor', v)}
              />
              <div className="control-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={state.style.boxShadow}
                    onChange={(e) => handlers.updateStyle('boxShadow', e.target.checked)}
                  />
                  Enable Box Shadow
                </label>
              </div>
            </div>
          )}
        </div>

        <div className={`section ${expandedSections.image ? 'expanded' : ''}`}>
          <SectionHeader title="Image" section="image" icon="🖼️" />
          {expandedSections.image && (
            <div className="section-content">
              <div className="control-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={state.image.showImage}
                    onChange={(e) => handlers.updateImage('showImage', e.target.checked)}
                  />
                  Show Image
                </label>
              </div>
              {state.image.showImage && (
                <>
                  <ImageUpload
                    imageUrl={state.image.imageUrl}
                    onImageChange={(v) => handlers.updateImage('imageUrl', v)}
                    onImageRemove={() => handlers.updateImage('imageUrl', '')}
                  />
                  <SliderControl label="Image Width" value={state.image.imageWidth} onChange={(v) => handlers.updateImage('imageWidth', v)} min={20} max={300} />
                  <SliderControl label="Image Height" value={state.image.imageHeight} onChange={(v) => handlers.updateImage('imageHeight', v)} min={20} max={300} />
                </>
              )}
            </div>
          )}
        </div>

        <div className={`section ${expandedSections.text ? 'expanded' : ''}`}>
          <SectionHeader title="Text" section="text" icon="📝" />
          {expandedSections.text && (
            <div className="section-content">
              {location.pathname === '/' && (
                <div className="control-group">
                  <label className="control-label">Text Content</label>
                  <textarea
                    value={state.text.content}
                    onChange={(e) => handlers.updateText('content', e.target.value)}
                    className="text-input"
                    rows={2}
                    aria-label="Text content"
                  />
                </div>
              )}
              {location.pathname === '/button' && (
                <div className="control-group">
                  <label className="control-label">Button Text</label>
                  <input
                    type="text"
                    value={state.button.text}
                    onChange={(e) => handlers.updateButton('text', e.target.value)}
                    className="text-input"
                    aria-label="Button text"
                  />
                </div>
              )}
              <SelectControl
                label="Font Family"
                value={location.pathname === '/button' ? state.button.textColor : state.text.fontFamily}
                onChange={(v) => location.pathname === '/button' ? handlers.updateButton('fontFamily', v) : handlers.updateText('fontFamily', v)}
                options={[
                  { value: 'Arial, sans-serif', label: 'Arial' },
                  { value: 'Georgia, serif', label: 'Georgia' },
                  { value: "'Courier New', monospace", label: 'Courier New' },
                  { value: "'Times New Roman', serif", label: 'Times New Roman' },
                  { value: "Verdana, sans-serif", label: 'Verdana' },
                ]}
              />
              <SliderControl label="Font Size" value={location.pathname === '/button' ? 16 : state.text.fontSize} onChange={(v) => location.pathname === '/button' ? null : handlers.updateText('fontSize', v)} min={8} max={72} />
              <SliderControl label="Font Weight" value={location.pathname === '/button' ? 500 : state.text.fontWeight} onChange={(v) => location.pathname === '/button' ? null : handlers.updateText('fontWeight', v)} min={100} max={900} unit="" />
              {location.pathname === '/button' ? (
                <ColorPicker
                  label="Button Text Color"
                  value={state.button.textColor}
                  onChange={(v) => handlers.updateButton('textColor', v)}
                />
              ) : (
                <ColorPicker
                  label="Text Color"
                  value={state.text.color}
                  onChange={(v) => handlers.updateText('color', v)}
                />
              )}
              {location.pathname === '/button' && (
                <ColorPicker
                  label="Button Background"
                  value={state.button.backgroundColor}
                  onChange={(v) => handlers.updateButton('backgroundColor', v)}
                />
              )}
              <SelectControl
                label="Text Align"
                value={state.text.textAlign}
                onChange={(v) => handlers.updateText('textAlign', v)}
                options={[
                  { value: 'left', label: 'Left' },
                  { value: 'center', label: 'Center' },
                  { value: 'right', label: 'Right' },
                  { value: 'justify', label: 'Justify' },
                ]}
              />
            </div>
          )}
        </div>

        <div className={`section ${expandedSections.animation ? 'expanded' : ''}`}>
          <SectionHeader title="Animation" section="animation" icon="✨" />
          {expandedSections.animation && (
            <div className="section-content">
              <SelectControl
                label="Animation Type"
                value={state.animation.type}
                onChange={(v) => handlers.updateAnimation('type', v)}
                options={[
                  { value: 'none', label: 'None' },
                  { value: 'fadeIn', label: 'Fade In' },
                  { value: 'slideUp', label: 'Slide Up' },
                  { value: 'scale', label: 'Scale' },
                  { value: 'bounce', label: 'Bounce' },
                  { value: 'pulse', label: 'Pulse' },
                ]}
              />
              <SliderControl label="Duration (ms)" value={state.animation.duration} onChange={(v) => handlers.updateAnimation('duration', v)} min={100} max={2000} unit="ms" />
              <SliderControl label="Delay (ms)" value={state.animation.delay} onChange={(v) => handlers.updateAnimation('delay', v)} min={0} max={1000} unit="ms" />
              <SelectControl
                label="Iteration Count"
                value={state.animation.iterationCount}
                onChange={(v) => handlers.updateAnimation('iterationCount', v)}
                options={[
                  { value: 1, label: 'Once' },
                  { value: 2, label: 'Twice' },
                  { value: 3, label: '3 Times' },
                  { value: 'infinite', label: 'Infinite' },
                ]}
              />
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={state.resetAll}
          className="reset-btn"
          aria-label="Reset all settings"
        >
          🔄 Reset All Settings
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
