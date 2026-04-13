import ColorPicker from './ColorPicker';

const icons = [
  { value: 'none', label: 'No Icon', symbol: '' },
  { value: 'star', label: 'Star', symbol: '⭐' },
  { value: 'heart', label: 'Heart', symbol: '❤️' },
  { value: 'check', label: 'Check', symbol: '✓' },
  { value: 'arrow', label: 'Arrow', symbol: '→' },
  { value: 'fire', label: 'Fire', symbol: '🔥' },
  { value: 'lightning', label: 'Lightning', symbol: '⚡' },
  { value: 'gear', label: 'Gear', symbol: '⚙️' },
];

const getIconSymbol = (iconValue) => {
  const icon = icons.find(i => i.value === iconValue);
  return icon ? icon.symbol : '';
};

const TextEditorComponent = ({ state, handlers }) => {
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

  const editorContentStyle = {
    fontFamily: state.textEditor.fontFamily,
    fontSize: `${state.textEditor.fontSize}px`,
    color: state.textEditor.color,
    backgroundColor: state.textEditor.backgroundColor,
    fontWeight: state.textEditor.bold ? 'bold' : 'normal',
    fontStyle: state.textEditor.italic ? 'italic' : 'normal',
    textDecoration: state.textEditor.underline ? 'underline' : 'none',
    ...animationStyle,
  };

  return (
    <div className="component-wrapper">
      <h3 className="component-title">Rich Text Editor Component</h3>
      <p className="component-description">
        A fully-featured rich text editor with icon integration, font selection, and animation options.
      </p>

      <div className="text-editor-toolbar">
        <button
          type="button"
          className={`toolbar-btn ${state.textEditor.bold ? 'active' : ''}`}
          onClick={() => handlers.updateTextEditor('bold', !state.textEditor.bold)}
          aria-label="Bold"
          title="Bold"
        >
          <strong>B</strong>
        </button>
        <button
          type="button"
          className={`toolbar-btn ${state.textEditor.italic ? 'active' : ''}`}
          onClick={() => handlers.updateTextEditor('italic', !state.textEditor.italic)}
          aria-label="Italic"
          title="Italic"
        >
          <em>I</em>
        </button>
        <button
          type="button"
          className={`toolbar-btn ${state.textEditor.underline ? 'active' : ''}`}
          onClick={() => handlers.updateTextEditor('underline', !state.textEditor.underline)}
          aria-label="Underline"
          title="Underline"
        >
          <u>U</u>
        </button>
        
        <div className="toolbar-divider"></div>
        
        <select
          value={state.textEditor.fontFamily}
          onChange={(e) => handlers.updateTextEditor('fontFamily', e.target.value)}
          className="toolbar-select"
          aria-label="Font Family"
        >
          <option value="Arial, sans-serif">Arial</option>
          <option value="Georgia, serif">Georgia</option>
          <option value="'Courier New', monospace">Courier New</option>
          <option value="'Times New Roman', serif">Times New Roman</option>
          <option value="Verdana, sans-serif">Verdana</option>
        </select>

        <select
          value={state.textEditor.fontSize}
          onChange={(e) => handlers.updateTextEditor('fontSize', Number(e.target.value))}
          className="toolbar-select"
          aria-label="Font Size"
        >
          {[12, 14, 16, 18, 20, 24, 28, 32, 48].map(size => (
            <option key={size} value={size}>{size}px</option>
          ))}
        </select>

        <div className="toolbar-divider"></div>

        <div className="toolbar-color-wrapper">
          <ColorPicker
            label="Text"
            value={state.textEditor.color}
            onChange={(v) => handlers.updateTextEditor('color', v)}
          />
        </div>
        <div className="toolbar-color-wrapper">
          <ColorPicker
            label="BG"
            value={state.textEditor.backgroundColor}
            onChange={(v) => handlers.updateTextEditor('backgroundColor', v)}
          />
        </div>

        <div className="toolbar-divider"></div>

        <select
          value={state.textEditor.icon}
          onChange={(e) => handlers.updateTextEditor('icon', e.target.value)}
          className="toolbar-select"
          aria-label="Select Icon"
        >
          {icons.map(icon => (
            <option key={icon.value} value={icon.value}>
              {icon.symbol} {icon.label}
            </option>
          ))}
        </select>

        {state.textEditor.icon !== 'none' && (
          <select
            value={state.textEditor.iconPosition}
            onChange={(e) => handlers.updateTextEditor('iconPosition', e.target.value)}
            className="toolbar-select"
            aria-label="Icon Position"
          >
            <option value="left">Icon Left</option>
            <option value="right">Icon Right</option>
          </select>
        )}
      </div>
      
      <div className="display-area">
        <div className={`text-editor-content ${getAnimationClass()}`} style={editorContentStyle}>
          {state.textEditor.icon !== 'none' && state.textEditor.iconPosition === 'left' && (
            <span className="editor-icon">{getIconSymbol(state.textEditor.icon)}</span>
          )}
          <textarea
            value={state.textEditor.content}
            onChange={(e) => handlers.updateTextEditor('content', e.target.value)}
            className="editor-textarea"
            style={editorContentStyle}
            aria-label="Text editor content"
          />
          {state.textEditor.icon !== 'none' && state.textEditor.iconPosition === 'right' && (
            <span className="editor-icon">{getIconSymbol(state.textEditor.icon)}</span>
          )}
        </div>
      </div>

      <div className="code-snippet">
        <h4>Text Editor Configuration:</h4>
        <pre>
          <code>{`.editor-content {
  font-family: ${state.textEditor.fontFamily};
  font-size: ${state.textEditor.fontSize}px;
  color: ${state.textEditor.color};
  background-color: ${state.textEditor.backgroundColor};
  font-weight: ${state.textEditor.bold ? 'bold' : 'normal'};
  font-style: ${state.textEditor.italic ? 'italic' : 'normal'};
  text-decoration: ${state.textEditor.underline ? 'underline' : 'none'};
}

icon: ${state.textEditor.icon} (${getIconSymbol(state.textEditor.icon)})
animation: ${state.animation.type} (${state.animation.duration}ms)
`}</code>
        </pre>
      </div>
    </div>
  );
};

export default TextEditorComponent;
