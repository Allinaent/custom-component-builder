import { useComponent } from '../../../context/ComponentContext';
import ColorPicker from '../../ColorPicker/ColorPicker';
import './Section.css';

const fontFamilies = [
  'Arial, sans-serif',
  'Georgia, serif',
  'Times New Roman, Times, serif',
  'Courier New, Courier, monospace',
  'Verdana, Geneva, sans-serif',
  'Trebuchet MS, Helvetica, sans-serif',
  'Impact, Charcoal, sans-serif',
  'Comic Sans MS, cursive',
  'Palatino Linotype, Book Antiqua, Palatino, serif',
  'Lucida Console, Monaco, monospace',
];

function TextSection() {
  const { styles, updateStyles } = useComponent();
  const { text, style } = styles;

  const handleNumberChange = (property, value) => {
    const numValue = value === '' ? 0 : parseFloat(value);
    updateStyles('text', property, numValue);
  };

  return (
    <div className="section">
      <h3 className="section-title">Text 设置</h3>

      <div className="section-group">
        <h4 className="group-title">Font Family</h4>
        <select
          value={text.fontFamily}
          onChange={(e) => updateStyles('text', 'fontFamily', e.target.value)}
          className="full-width-select"
        >
          {fontFamilies.map((font) => (
            <option key={font} value={font} style={{ fontFamily: font }}>
              {font.split(',')[0]}
            </option>
          ))}
        </select>
      </div>

      <div className="section-group">
        <h4 className="group-title">Font Size</h4>
        <div className="input-with-unit">
          <input
            type="number"
            value={text.fontSize}
            onChange={(e) => handleNumberChange('fontSize', e.target.value)}
            min="8"
            max="200"
          />
          <span className="unit">px</span>
        </div>
        <div className="quick-sizes">
          {[12, 14, 16, 18, 20, 24, 28, 32, 40, 48].map((size) => (
            <button
              key={size}
              className={`size-btn ${text.fontSize === size ? 'active' : ''}`}
              onClick={() => updateStyles('text', 'fontSize', size)}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Font Weight</h4>
        <div className="button-group">
          {['normal', 'bold', 'lighter', '100', '200', '300', '400', '500', '600', '700', '800', '900'].slice(0, 8).map((weight) => (
            <button
              key={weight}
              className={`toggle-btn ${text.fontWeight === weight ? 'active' : ''}`}
              onClick={() => updateStyles('text', 'fontWeight', weight)}
            >
              {weight}
            </button>
          ))}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Font Style</h4>
        <div className="button-group">
          {['normal', 'italic', 'oblique'].map((fontStyle) => (
            <button
              key={fontStyle}
              className={`toggle-btn ${text.fontStyle === fontStyle ? 'active' : ''}`}
              onClick={() => updateStyles('text', 'fontStyle', fontStyle)}
            >
              {fontStyle}
            </button>
          ))}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Text Align</h4>
        <div className="button-group">
          {['left', 'center', 'right', 'justify'].map((align) => (
            <button
              key={align}
              className={`toggle-btn ${text.textAlign === align ? 'active' : ''}`}
              onClick={() => updateStyles('text', 'textAlign', align)}
            >
              {align}
            </button>
          ))}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Line Height</h4>
        <div className="slider-container">
          <input
            type="range"
            min="1"
            max="3"
            step="0.1"
            value={text.lineHeight}
            onChange={(e) => updateStyles('text', 'lineHeight', parseFloat(e.target.value))}
          />
          <span className="slider-value">{text.lineHeight}</span>
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Letter Spacing</h4>
        <div className="input-with-unit">
          <input
            type="number"
            value={text.letterSpacing}
            onChange={(e) => handleNumberChange('letterSpacing', e.target.value)}
            min="-10"
            max="50"
          />
          <span className="unit">px</span>
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Text Decoration</h4>
        <div className="button-group">
          {['none', 'underline', 'overline', 'line-through'].map((decoration) => (
            <button
              key={decoration}
              className={`toggle-btn ${text.textDecoration === decoration ? 'active' : ''}`}
              onClick={() => updateStyles('text', 'textDecoration', decoration)}
            >
              {decoration}
            </button>
          ))}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Text Transform</h4>
        <div className="button-group">
          {['none', 'uppercase', 'lowercase', 'capitalize'].map((transform) => (
            <button
              key={transform}
              className={`toggle-btn ${text.textTransform === transform ? 'active' : ''}`}
              onClick={() => updateStyles('text', 'textTransform', transform)}
            >
              {transform}
            </button>
          ))}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Text Color</h4>
        <ColorPicker
          label="Color"
          value={style.textColor}
          onChange={(color) => updateStyles('style', 'textColor', color)}
        />
      </div>
    </div>
  );
}

export default TextSection;
