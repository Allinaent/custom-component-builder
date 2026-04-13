import { useComponent } from '../../../context/ComponentContext';
import ColorPicker from '../../ColorPicker/ColorPicker';
import './Section.css';

function StyleSection() {
  const { styles, updateStyles } = useComponent();
  const { style } = styles;

  const handleNumberChange = (property, value) => {
    const numValue = value === '' ? 0 : parseInt(value, 10);
    updateStyles('style', property, numValue);
  };

  const boxShadowPresets = [
    { name: 'None', value: 'none' },
    { name: 'Small', value: '0 1px 3px rgba(0,0,0,0.12)' },
    { name: 'Medium', value: '0 4px 6px rgba(0,0,0,0.1)' },
    { name: 'Large', value: '0 10px 25px rgba(0,0,0,0.15)' },
    { name: 'XLarge', value: '0 20px 40px rgba(0,0,0,0.2)' },
  ];

  return (
    <div className="section">
      <h3 className="section-title">Style 设置</h3>

      <div className="section-group">
        <h4 className="group-title">Colors (颜色)</h4>
        <div className="color-row">
          <ColorPicker
            label="Background"
            value={style.backgroundColor}
            onChange={(color) => updateStyles('style', 'backgroundColor', color)}
          />
          <ColorPicker
            label="Text Color"
            value={style.textColor}
            onChange={(color) => updateStyles('style', 'textColor', color)}
          />
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Border (边框)</h4>
        <div className="input-row">
          <div className="input-item">
            <label>Radius</label>
            <div className="input-with-unit">
              <input
                type="number"
                value={style.borderRadius}
                onChange={(e) => handleNumberChange('borderRadius', e.target.value)}
                min="0"
              />
              <span className="unit">px</span>
            </div>
          </div>
          <div className="input-item">
            <label>Width</label>
            <div className="input-with-unit">
              <input
                type="number"
                value={style.borderWidth}
                onChange={(e) => handleNumberChange('borderWidth', e.target.value)}
                min="0"
              />
              <span className="unit">px</span>
            </div>
          </div>
        </div>
        <div className="input-row">
          <div className="input-item flex-1">
            <label>Style</label>
            <select
              value={style.borderStyle}
              onChange={(e) => updateStyles('style', 'borderStyle', e.target.value)}
            >
              <option value="solid">Solid</option>
              <option value="dashed">Dashed</option>
              <option value="dotted">Dotted</option>
              <option value="double">Double</option>
              <option value="none">None</option>
            </select>
          </div>
          <div className="input-item flex-1">
            <ColorPicker
              label="Border Color"
              value={style.borderColor}
              onChange={(color) => updateStyles('style', 'borderColor', color)}
            />
          </div>
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Shadow (阴影)</h4>
        <div className="shadow-presets">
          {boxShadowPresets.map((preset) => (
            <button
              key={preset.name}
              className={`shadow-btn ${style.boxShadow === preset.value ? 'active' : ''}`}
              onClick={() => updateStyles('style', 'boxShadow', preset.value)}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Opacity (透明度)</h4>
        <div className="slider-container">
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={style.opacity}
            onChange={(e) => updateStyles('style', 'opacity', parseFloat(e.target.value))}
          />
          <span className="slider-value">{Math.round(style.opacity * 100)}%</span>
        </div>
      </div>
    </div>
  );
}

export default StyleSection;
