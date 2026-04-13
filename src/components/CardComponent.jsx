const CardComponent = ({ state }) => {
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

  const cardStyle = {
    marginTop: `${state.layout.marginTop}px`,
    marginBottom: `${state.layout.marginBottom}px`,
    marginLeft: `${state.layout.marginLeft}px`,
    marginRight: `${state.layout.marginRight}px`,
    paddingTop: `${state.layout.paddingTop}px`,
    paddingBottom: `${state.layout.paddingBottom}px`,
    paddingLeft: `${state.layout.paddingLeft}px`,
    paddingRight: `${state.layout.paddingRight}px`,
    width: state.layout.width,
    height: state.layout.height === 'auto' ? 'auto' : `${state.layout.height}px`,
    backgroundColor: state.style.backgroundColor,
    borderRadius: `${state.style.borderRadius}px`,
    borderWidth: `${state.style.borderWidth}px`,
    borderColor: state.style.borderColor,
    borderStyle: state.style.borderStyle,
    boxShadow: state.style.boxShadow ? '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)' : 'none',
    fontFamily: state.text.fontFamily,
    fontSize: `${state.text.fontSize}px`,
    fontWeight: state.text.fontWeight,
    color: state.text.color,
    textAlign: state.text.textAlign,
    lineHeight: state.text.lineHeight,
    letterSpacing: `${state.text.letterSpacing}px`,
    ...animationStyle,
  };

  return (
    <div className="component-wrapper">
      <h3 className="component-title">Card Component Preview</h3>
      <p className="component-description">
        This card demonstrates dynamic customization. Adjust properties in the sidebar to see real-time changes.
      </p>
      
      <div className="display-area">
        <div 
          className={`custom-card ${getAnimationClass()}`} 
          style={cardStyle}
          role="region"
          aria-label="Customizable card preview"
        >
          {state.image.showImage && state.image.imageUrl && (
            <div className="card-image-container">
              <img
                src={state.image.imageUrl}
                alt={state.image.imageAlt}
                style={{
                  width: `${state.image.imageWidth}px`,
                  height: `${state.image.imageHeight}px`,
                  objectFit: 'cover',
                  borderRadius: '4px',
                }}
              />
            </div>
          )}
          <p>{state.text.content}</p>
        </div>
      </div>

      <div className="code-snippet">
        <h4>Generated CSS Styles:</h4>
        <pre>
          <code>{`.custom-card {
  margin: ${state.layout.marginTop}px ${state.layout.marginRight}px ${state.layout.marginBottom}px ${state.layout.marginLeft}px;
  padding: ${state.layout.paddingTop}px ${state.layout.paddingRight}px ${state.layout.paddingBottom}px ${state.layout.paddingLeft}px;
  width: ${state.layout.width};
  background: ${state.style.backgroundColor};
  border-radius: ${state.style.borderRadius}px;
  border: ${state.style.borderWidth}px ${state.style.borderStyle} ${state.style.borderColor};
  box-shadow: ${state.style.boxShadow ? '0 4px 6px rgba(0,0,0,0.1)' : 'none'};
  color: ${state.text.color};
  font-family: ${state.text.fontFamily};
  font-size: ${state.text.fontSize}px;
  font-weight: ${state.text.fontWeight};
  text-align: ${state.text.textAlign};
}`}</code>
        </pre>
      </div>
    </div>
  );
};

export default CardComponent;
