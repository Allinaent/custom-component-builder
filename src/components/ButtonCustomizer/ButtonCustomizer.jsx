import { useState } from 'react';
import { useComponent } from '../../context/ComponentContext';
import ColorPicker from '../ColorPicker/ColorPicker';
import './ButtonCustomizer.css';

function ButtonCustomizer() {
  const { styles, updateStyles, getButtonStyles } = useComponent();
  const { button } = styles;
  const [buttonText, setButtonText] = useState(button.text);
  const buttonStyles = getButtonStyles();

  const handleButtonChange = (property, value) => {
    updateStyles('button', property, value);
  };

  const handleNumberChange = (property, value) => {
    const numValue = value === '' ? 0 : parseInt(value, 10);
    updateStyles('button', property, numValue);
  };

  const handleTextChange = (e) => {
    setButtonText(e.target.value);
    updateStyles('button', 'text', e.target.value);
  };

  return (
    <div className="button-customizer">
      <div className="component-wrapper">
        <h3 className="component-label">Button Preview</h3>
        <div className="button-preview-area">
          <button
            style={buttonStyles}
            disabled={button.isDisabled}
          >
            {buttonText || 'Button'}
          </button>
        </div>
      </div>

      <div className="button-controls">
        <div className="control-group">
          <h4>Button Text</h4>
          <input
            type="text"
            value={buttonText}
            onChange={handleTextChange}
            placeholder="Button text..."
            className="text-input"
          />
        </div>

        <div className="control-group">
          <h4>Colors</h4>
          <div className="color-controls">
            <ColorPicker
              label="Background"
              value={button.backgroundColor}
              onChange={(color) => handleButtonChange('backgroundColor', color)}
            />
            <ColorPicker
              label="Text Color"
              value={button.textColor}
              onChange={(color) => handleButtonChange('textColor', color)}
            />
          </div>
        </div>

        <div className="control-group">
          <h4>Size</h4>
          <div className="size-buttons">
            {['small', 'medium', 'large'].map((size) => (
              <button
                key={size}
                className={`size-btn ${button.size === size ? 'active' : ''}`}
                onClick={() => handleButtonChange('size', size)}
              >
                {size.charAt(0).toUpperCase() + size.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="control-group">
          <h4>Margin</h4>
          <div className="spacing-grid">
            <div className="spacing-item">
              <label>Top</label>
              <input
                type="number"
                value={button.marginTop}
                onChange={(e) => handleNumberChange('marginTop', e.target.value)}
              />
            </div>
            <div className="spacing-item">
              <label>Bottom</label>
              <input
                type="number"
                value={button.marginBottom}
                onChange={(e) => handleNumberChange('marginBottom', e.target.value)}
              />
            </div>
            <div className="spacing-item">
              <label>Left</label>
              <input
                type="number"
                value={button.marginLeft}
                onChange={(e) => handleNumberChange('marginLeft', e.target.value)}
              />
            </div>
            <div className="spacing-item">
              <label>Right</label>
              <input
                type="number"
                value={button.marginRight}
                onChange={(e) => handleNumberChange('marginRight', e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="control-group">
          <h4>Padding</h4>
          <div className="spacing-grid">
            <div className="spacing-item">
              <label>Top</label>
              <input
                type="number"
                value={button.paddingTop}
                onChange={(e) => handleNumberChange('paddingTop', e.target.value)}
              />
            </div>
            <div className="spacing-item">
              <label>Bottom</label>
              <input
                type="number"
                value={button.paddingBottom}
                onChange={(e) => handleNumberChange('paddingBottom', e.target.value)}
              />
            </div>
            <div className="spacing-item">
              <label>Left</label>
              <input
                type="number"
                value={button.paddingLeft}
                onChange={(e) => handleNumberChange('paddingLeft', e.target.value)}
              />
            </div>
            <div className="spacing-item">
              <label>Right</label>
              <input
                type="number"
                value={button.paddingRight}
                onChange={(e) => handleNumberChange('paddingRight', e.target.value)}
              />
            </div>
          </div>
        </div>

        <div className="control-group">
          <h4>Border</h4>
          <div className="border-controls">
            <div className="border-item">
              <label>Radius</label>
              <input
                type="number"
                value={button.borderRadius}
                onChange={(e) => handleNumberChange('borderRadius', e.target.value)}
              />
            </div>
            <div className="border-item">
              <label>Width</label>
              <input
                type="number"
                value={button.borderWidth}
                onChange={(e) => handleNumberChange('borderWidth', e.target.value)}
              />
            </div>
            <ColorPicker
              label="Border Color"
              value={button.borderColor}
              onChange={(color) => handleButtonChange('borderColor', color)}
            />
          </div>
        </div>

        <div className="control-group">
          <h4>Options</h4>
          <div className="option-toggles">
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={button.isDisabled}
                onChange={(e) => handleButtonChange('isDisabled', e.target.checked)}
              />
              <span>Disabled</span>
            </label>
            <label className="toggle-label">
              <input
                type="checkbox"
                checked={button.isFullWidth}
                onChange={(e) => handleButtonChange('isFullWidth', e.target.checked)}
              />
              <span>Full Width</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ButtonCustomizer;
