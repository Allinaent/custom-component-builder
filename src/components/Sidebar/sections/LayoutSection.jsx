import { useComponent } from '../../../context/ComponentContext';
import './Section.css';

function LayoutSection() {
  const { styles, updateStyles } = useComponent();
  const { layout } = styles;

  const handleNumberChange = (property, value) => {
    const numValue = value === '' ? 0 : parseInt(value, 10);
    updateStyles('layout', property, numValue);
  };

  const handleSizeChange = (property, value) => {
    if (value === 'auto') {
      updateStyles('layout', property, 'auto');
    } else {
      const numValue = value === '' ? 'auto' : parseInt(value, 10);
      updateStyles('layout', property, numValue);
    }
  };

  return (
    <div className="section">
      <h3 className="section-title">Layout 设置</h3>
      
      <div className="section-group">
        <h4 className="group-title">Margin (外边距)</h4>
        <div className="input-grid-2x2">
          <div className="input-item">
            <label>Top</label>
            <div className="input-with-unit">
              <input
                type="number"
                value={layout.marginTop}
                onChange={(e) => handleNumberChange('marginTop', e.target.value)}
                min="0"
              />
              <span className="unit">px</span>
            </div>
          </div>
          <div className="input-item">
            <label>Bottom</label>
            <div className="input-with-unit">
              <input
                type="number"
                value={layout.marginBottom}
                onChange={(e) => handleNumberChange('marginBottom', e.target.value)}
                min="0"
              />
              <span className="unit">px</span>
            </div>
          </div>
          <div className="input-item">
            <label>Left</label>
            <div className="input-with-unit">
              <input
                type="number"
                value={layout.marginLeft}
                onChange={(e) => handleNumberChange('marginLeft', e.target.value)}
                min="0"
              />
              <span className="unit">px</span>
            </div>
          </div>
          <div className="input-item">
            <label>Right</label>
            <div className="input-with-unit">
              <input
                type="number"
                value={layout.marginRight}
                onChange={(e) => handleNumberChange('marginRight', e.target.value)}
                min="0"
              />
              <span className="unit">px</span>
            </div>
          </div>
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Padding (内边距)</h4>
        <div className="input-grid-2x2">
          <div className="input-item">
            <label>Top</label>
            <div className="input-with-unit">
              <input
                type="number"
                value={layout.paddingTop}
                onChange={(e) => handleNumberChange('paddingTop', e.target.value)}
                min="0"
              />
              <span className="unit">px</span>
            </div>
          </div>
          <div className="input-item">
            <label>Bottom</label>
            <div className="input-with-unit">
              <input
                type="number"
                value={layout.paddingBottom}
                onChange={(e) => handleNumberChange('paddingBottom', e.target.value)}
                min="0"
              />
              <span className="unit">px</span>
            </div>
          </div>
          <div className="input-item">
            <label>Left</label>
            <div className="input-with-unit">
              <input
                type="number"
                value={layout.paddingLeft}
                onChange={(e) => handleNumberChange('paddingLeft', e.target.value)}
                min="0"
              />
              <span className="unit">px</span>
            </div>
          </div>
          <div className="input-item">
            <label>Right</label>
            <div className="input-with-unit">
              <input
                type="number"
                value={layout.paddingRight}
                onChange={(e) => handleNumberChange('paddingRight', e.target.value)}
                min="0"
              />
              <span className="unit">px</span>
            </div>
          </div>
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Dimensions (尺寸)</h4>
        <div className="input-row">
          <div className="input-item flex-1">
            <label>Width</label>
            <div className="input-with-unit">
              <input
                type="text"
                value={layout.width === 'auto' ? '' : layout.width}
                onChange={(e) => handleSizeChange('width', e.target.value)}
                placeholder="auto"
              />
              <span className="unit">px</span>
            </div>
            <button 
              className="auto-btn"
              onClick={() => updateStyles('layout', 'width', 'auto')}
            >
              Auto
            </button>
          </div>
          <div className="input-item flex-1">
            <label>Height</label>
            <div className="input-with-unit">
              <input
                type="text"
                value={layout.height === 'auto' ? '' : layout.height}
                onChange={(e) => handleSizeChange('height', e.target.value)}
                placeholder="auto"
              />
              <span className="unit">px</span>
            </div>
            <button 
              className="auto-btn"
              onClick={() => updateStyles('layout', 'height', 'auto')}
            >
              Auto
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LayoutSection;
