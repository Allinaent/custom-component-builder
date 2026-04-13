import { useComponent } from '../../context/ComponentContext';
import ButtonCustomizer from '../ButtonCustomizer/ButtonCustomizer';
import TextEditor from '../TextEditor/TextEditor';
import './DisplayArea.css';

function DisplayArea() {
  const { currentComponent, styles, getGeneratedStyles } = useComponent();
  const generatedStyles = getGeneratedStyles();
  const { image } = styles;

  const renderComponent = () => {
    switch (currentComponent) {
      case 'div':
        return (
          <div className="component-wrapper">
            <h3 className="component-label">Div Container</h3>
            <div
              className="preview-div"
              style={{
                ...generatedStyles,
                backgroundImage: image.src ? `url(${image.src})` : 'none',
                backgroundSize: image.backgroundSize,
                backgroundPosition: image.backgroundPosition,
                backgroundRepeat: image.backgroundRepeat,
              }}
            >
              {image.src ? (
                <img 
                  src={image.src} 
                  alt={image.alt} 
                  style={{ 
                    width: '100%', 
                    height: '100%', 
                    objectFit: image.objectFit,
                    borderRadius: 'inherit'
                  }} 
                />
              ) : (
                <span className="placeholder-text">Div Container - 在侧边栏自定义属性</span>
              )}
            </div>
          </div>
        );

      case 'button':
        return <ButtonCustomizer />;

      case 'text':
        return <TextEditor />;

      case 'card':
        return (
          <div className="component-wrapper">
            <h3 className="component-label">Card Component</h3>
            <div
              className="preview-card"
              style={{
                ...generatedStyles,
                backgroundImage: image.src ? `url(${image.src})` : 'none',
                backgroundSize: image.backgroundSize,
                backgroundPosition: image.backgroundPosition,
                backgroundRepeat: image.backgroundRepeat,
              }}
            >
              {image.src && (
                <div className="card-image">
                  <img src={image.src} alt={image.alt} style={{ objectFit: image.objectFit }} />
                </div>
              )}
              <div className="card-content">
                <h4 className="card-title">Card Title</h4>
                <p className="card-text">
                  这是一个卡片组件示例。您可以通过侧边栏自定义其样式属性。
                </p>
              </div>
            </div>
          </div>
        );

      case 'image':
        return (
          <div className="component-wrapper">
            <h3 className="component-label">Image Component</h3>
            <div
              className="preview-image-container"
              style={generatedStyles}
            >
              {image.src ? (
                <img
                  src={image.src}
                  alt={image.alt}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: image.objectFit,
                    borderRadius: 'inherit',
                  }}
                />
              ) : (
                <div className="image-placeholder">
                  <span className="placeholder-icon">🖼️</span>
                  <span className="placeholder-text">上传或输入图片 URL</span>
                </div>
              )}
            </div>
          </div>
        );

      case 'input':
        return (
          <div className="component-wrapper">
            <h3 className="component-label">Input Field</h3>
            <div className="input-group" style={generatedStyles}>
              <label className="input-label">Input Label</label>
              <input
                type="text"
                placeholder="输入文本..."
                className="preview-input"
                style={{
                  fontFamily: styles.text.fontFamily,
                  fontSize: `${styles.text.fontSize}px`,
                  color: styles.style.textColor,
                  borderRadius: `${styles.style.borderRadius}px`,
                }}
              />
            </div>
          </div>
        );

      default:
        return (
          <div className="component-wrapper">
            <div className="preview-div" style={generatedStyles}>
              <span className="placeholder-text">选择一个组件类型开始自定义</span>
            </div>
          </div>
        );
    }
  };

  return (
    <main className="display-area">
      <div className="display-header">
        <h2>Preview</h2>
        <span className="current-component">
          当前组件: <strong>{currentComponent}</strong>
        </span>
      </div>
      <div className="display-content">
        {renderComponent()}
      </div>
      <div className="code-preview">
        <h4>Generated CSS</h4>
        <pre>
          <code>{JSON.stringify(generatedStyles, null, 2)}</code>
        </pre>
      </div>
    </main>
  );
}

export default DisplayArea;
