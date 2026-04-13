const ButtonComponent = ({ state }) => {
  const getSizeStyles = () => {
    const sizes = {
      sm: { fontSize: '12px', padding: '8px 16px' },
      md: { fontSize: '14px', padding: '12px 24px' },
      lg: { fontSize: '16px', padding: '16px 32px' },
      xl: { fontSize: '18px', padding: '20px 40px' },
    };
    return sizes[state.button.size] || sizes.md;
  };

  const sizeStyles = getSizeStyles();
  const getAnimationClass = () => {
    const animType = state.animation.type;
    if (animType === 'none') return '';
    return `animate-${animType}`;
  };

  const animationStyle = {
    animationDuration: `${state.animation.duration}ms`,
    animationDelay: `${state.animation.delay}ms`,
    animationIterationCount: state.animation.iterationCount,
  };

  const buttonStyle = {
    marginTop: `${state.button.marginTop}px`,
    marginBottom: `${state.button.marginBottom}px`,
    marginLeft: `${state.button.marginLeft}px`,
    marginRight: `${state.button.marginRight}px`,
    paddingTop: `${state.button.paddingTop}px`,
    paddingBottom: `${state.button.paddingBottom}px`,
    paddingLeft: `${state.button.paddingLeft}px`,
    paddingRight: `${state.button.paddingRight}px`,
    backgroundColor: state.button.backgroundColor,
    color: state.button.textColor,
    borderRadius: `${state.button.borderRadius}px`,
    borderWidth: `${state.button.borderWidth}px`,
    borderStyle: 'solid',
    borderColor: state.button.backgroundColor,
    fontSize: sizeStyles.fontSize,
    cursor: 'pointer',
    transition: 'all 0.2s ease',
    ...animationStyle,
  };

  return (
    <div className="component-wrapper">
      <h3 className="component-title">Button Component Preview</h3>
      <p className="component-description">
        Customize button properties in the sidebar. Changes to text, colors, size, and spacing are reflected instantly.
      </p>
      
      <div className="display-area">
        <button
          className={`custom-button ${getAnimationClass()}`}
          style={buttonStyle}
          onClick={() => alert('Button clicked! Custom actions can be attached here.')}
          onMouseEnter={(e) => {
            e.target.style.opacity = '0.9';
            e.target.style.transform = 'translateY(-1px)';
          }}
          onMouseLeave={(e) => {
            e.target.style.opacity = '1';
            e.target.style.transform = 'translateY(0)';
          }}
        >
          {state.button.text}
        </button>
      </div>

      <div className="button-size-presets">
        <h4>Size Presets:</h4>
        <div className="preset-buttons">
          <button 
            className={`preset-btn ${state.button.size === 'sm' ? 'active' : ''}`}
            onClick={() => state.updateButton('size', 'sm')}
          >
            Small
          </button>
          <button 
            className={`preset-btn ${state.button.size === 'md' ? 'active' : ''}`}
            onClick={() => state.updateButton('size', 'md')}
          >
            Medium
          </button>
          <button 
            className={`preset-btn ${state.button.size === 'lg' ? 'active' : ''}`}
            onClick={() => state.updateButton('size', 'lg')}
          >
            Large
          </button>
          <button 
            className={`preset-btn ${state.button.size === 'xl' ? 'active' : ''}`}
            onClick={() => state.updateButton('size', 'xl')}
          >
            Extra Large
          </button>
        </div>
      </div>

      <div className="code-snippet">
        <h4>Generated Button Styles:</h4>
        <pre>
          <code>{`.custom-button {
  margin: ${state.button.marginTop}px ${state.button.marginRight}px ${state.button.marginBottom}px ${state.button.marginLeft}px;
  padding: ${state.button.paddingTop}px ${state.button.paddingRight}px ${state.button.paddingBottom}px ${state.button.paddingLeft}px;
  background: ${state.button.backgroundColor};
  color: ${state.button.textColor};
  border-radius: ${state.button.borderRadius}px;
  border: ${state.button.borderWidth}px solid ${state.button.backgroundColor};
  font-size: ${sizeStyles.fontSize};
  cursor: pointer;
  transition: all 0.2s ease;
}

.custom-button:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}`}</code>
        </pre>
      </div>
    </div>
  );
};

export default ButtonComponent;
