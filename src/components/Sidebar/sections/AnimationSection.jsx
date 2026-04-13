import { useComponent } from '../../../context/ComponentContext';
import './Section.css';

const animationTypes = [
  { id: 'none', name: 'None' },
  { id: 'fadeIn', name: 'Fade In' },
  { id: 'fadeOut', name: 'Fade Out' },
  { id: 'slideInLeft', name: 'Slide In Left' },
  { id: 'slideInRight', name: 'Slide In Right' },
  { id: 'slideInUp', name: 'Slide In Up' },
  { id: 'slideInDown', name: 'Slide In Down' },
  { id: 'zoomIn', name: 'Zoom In' },
  { id: 'zoomOut', name: 'Zoom Out' },
  { id: 'bounce', name: 'Bounce' },
  { id: 'pulse', name: 'Pulse' },
  { id: 'shake', name: 'Shake' },
  { id: 'rotate', name: 'Rotate' },
  { id: 'swing', name: 'Swing' },
  { id: 'tada', name: 'Tada' },
  { id: 'wobble', name: 'Wobble' },
];

const timingFunctions = [
  { id: 'ease', name: 'Ease' },
  { id: 'ease-in', name: 'Ease In' },
  { id: 'ease-out', name: 'Ease Out' },
  { id: 'ease-in-out', name: 'Ease In Out' },
  { id: 'linear', name: 'Linear' },
  { id: 'step-start', name: 'Step Start' },
  { id: 'step-end', name: 'Step End' },
];

function AnimationSection() {
  const { styles, updateStyles } = useComponent();
  const { animation } = styles;

  const handleNumberChange = (property, value) => {
    const numValue = value === '' ? 0 : parseFloat(value);
    updateStyles('animation', property, numValue);
  };

  return (
    <div className="section">
      <h3 className="section-title">Animation 设置</h3>

      <div className="section-group">
        <h4 className="group-title">Animation Type</h4>
        <div className="animation-grid">
          {animationTypes.map((anim) => (
            <button
              key={anim.id}
              className={`animation-btn ${animation.animationType === anim.id ? 'active' : ''}`}
              onClick={() => updateStyles('animation', 'animationType', anim.id)}
            >
              {anim.name}
            </button>
          ))}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Duration</h4>
        <div className="input-with-unit">
          <input
            type="number"
            value={animation.animationDuration}
            onChange={(e) => handleNumberChange('animationDuration', e.target.value)}
            min="0.1"
            step="0.1"
          />
          <span className="unit">s</span>
        </div>
        <div className="quick-sizes">
          {[0.5, 1, 1.5, 2, 3, 5].map((dur) => (
            <button
              key={dur}
              className={`size-btn ${animation.animationDuration === dur ? 'active' : ''}`}
              onClick={() => updateStyles('animation', 'animationDuration', dur)}
            >
              {dur}s
            </button>
          ))}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Delay</h4>
        <div className="input-with-unit">
          <input
            type="number"
            value={animation.animationDelay}
            onChange={(e) => handleNumberChange('animationDelay', e.target.value)}
            min="0"
            step="0.1"
          />
          <span className="unit">s</span>
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Iteration Count</h4>
        <div className="iteration-options">
          <input
            type="number"
            value={animation.animationIteration === 'infinite' ? '' : animation.animationIteration}
            onChange={(e) => handleNumberChange('animationIteration', e.target.value)}
            min="1"
            disabled={animation.animationIteration === 'infinite'}
            placeholder="次数"
          />
          <button
            className={`infinite-btn ${animation.animationIteration === 'infinite' ? 'active' : ''}`}
            onClick={() => {
              const newValue = animation.animationIteration === 'infinite' ? 1 : 'infinite';
              updateStyles('animation', 'animationIteration', newValue);
            }}
          >
            ∞ Infinite
          </button>
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Timing Function</h4>
        <div className="timing-grid">
          {timingFunctions.map((timing) => (
            <button
              key={timing.id}
              className={`timing-btn ${animation.animationTiming === timing.id ? 'active' : ''}`}
              onClick={() => updateStyles('animation', 'animationTiming', timing.id)}
            >
              {timing.name}
            </button>
          ))}
        </div>
      </div>

      <div className="section-group">
        <h4 className="group-title">Preview</h4>
        <div className="animation-preview-box">
          <div
            className="preview-element"
            style={{
              animation: animation.animationType !== 'none'
                ? `${animation.animationType} ${animation.animationDuration}s ${animation.animationTiming} ${animation.animationDelay}s ${animation.animationIteration === 'infinite' ? 'infinite' : animation.animationIteration}`
                : 'none',
            }}
          >
            Preview
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnimationSection;
