import { useState, useRef, useEffect } from 'react';
import './ColorPicker.css';

function ColorPicker({ label, value, onChange, presetColors = [] }) {
  const [isOpen, setIsOpen] = useState(false);
  const [localValue, setLocalValue] = useState(value);
  const pickerRef = useRef(null);

  const defaultPresets = [
    '#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff',
    '#ffff00', '#ff00ff', '#00ffff', '#ff6b6b', '#4ecdc4',
    '#45b7d1', '#96ceb4', '#ffeaa7', '#dfe6e9', '#6c5ce7',
    '#fd79a8', '#00b894', '#e17055', '#0984e3', '#636e72',
  ];

  const colors = presetColors.length > 0 ? presetColors : defaultPresets;

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (pickerRef.current && !pickerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleColorChange = (e) => {
    const newColor = e.target.value;
    setLocalValue(newColor);
    onChange(newColor);
  };

  const handlePresetClick = (color) => {
    setLocalValue(color);
    onChange(color);
  };

  const handleInputChange = (e) => {
    const newColor = e.target.value;
    setLocalValue(newColor);
    if (/^#[0-9A-Fa-f]{6}$/.test(newColor)) {
      onChange(newColor);
    }
  };

  return (
    <div className="color-picker-wrapper" ref={pickerRef}>
      {label && <label className="color-picker-label">{label}</label>}
      <div className="color-picker-container">
        <div
          className="color-preview"
          style={{ backgroundColor: localValue }}
          onClick={() => setIsOpen(!isOpen)}
        >
          <input
            type="color"
            value={localValue}
            onChange={handleColorChange}
            className="color-input-hidden"
          />
        </div>
        <input
          type="text"
          value={localValue}
          onChange={handleInputChange}
          className="color-text-input"
          placeholder="#000000"
        />
      </div>
      
      {isOpen && (
        <div className="color-picker-dropdown">
          <div className="color-presets">
            {colors.map((color, index) => (
              <div
                key={index}
                className={`color-preset ${localValue === color ? 'active' : ''}`}
                style={{ backgroundColor: color }}
                onClick={() => handlePresetClick(color)}
              />
            ))}
          </div>
          <div className="color-picker-native">
            <input
              type="color"
              value={localValue}
              onChange={handleColorChange}
              className="color-input-native"
            />
            <span>选择自定义颜色</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default ColorPicker;
