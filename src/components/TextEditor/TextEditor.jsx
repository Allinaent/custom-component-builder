import { useState, useRef, useCallback } from 'react';
import { useComponent } from '../../context/ComponentContext';
import ColorPicker from '../ColorPicker/ColorPicker';
import { 
  FaBold, FaItalic, FaUnderline, FaStrikethrough, 
  FaAlignLeft, FaAlignCenter, FaAlignRight, FaAlignJustify,
  FaListUl, FaListOl, FaQuoteRight, FaLink, FaUnlink,
  FaUndo, FaRedo, FaCode
} from 'react-icons/fa';
import './TextEditor.css';

const fontFamilies = [
  'Arial, sans-serif',
  'Georgia, serif',
  'Times New Roman, Times, serif',
  'Courier New, Courier, monospace',
  'Verdana, Geneva, sans-serif',
  'Trebuchet MS, Helvetica, sans-serif',
  'Impact, Charcoal, sans-serif',
  'Comic Sans MS, cursive',
];

const fontSizes = [12, 14, 16, 18, 20, 24, 28, 32, 36, 48, 64, 72];

function TextEditor() {
  const { styles, updateStyles, getGeneratedStyles } = useComponent();
  const { text, style, animation } = styles;
  const editorRef = useRef(null);
  const [content, setContent] = useState('<p>在此编辑您的文本内容...</p>');
  const [activeFormats, setActiveFormats] = useState({
    bold: false,
    italic: false,
    underline: false,
    strikethrough: false,
  });

  const execCommand = useCallback((command, value = null) => {
    document.execCommand(command, false, value);
    if (editorRef.current) {
      setContent(editorRef.current.innerHTML);
    }
    updateActiveFormats();
  }, []);

  const updateActiveFormats = () => {
    setActiveFormats({
      bold: document.queryCommandState('bold'),
      italic: document.queryCommandState('italic'),
      underline: document.queryCommandState('underline'),
      strikethrough: document.queryCommandState('strikeThrough'),
    });
  };

  const handleFontFamily = (e) => {
    updateStyles('text', 'fontFamily', e.target.value);
    execCommand('fontName', e.target.value);
  };

  const handleFontSize = (e) => {
    const size = parseInt(e.target.value, 10);
    updateStyles('text', 'fontSize', size);
    execCommand('fontSize', 7);
    const fontElements = editorRef.current.querySelectorAll('font[size="7"]');
    fontElements.forEach(el => {
      el.removeAttribute('size');
      el.style.fontSize = `${size}px`;
    });
  };

  const handleColorChange = (color) => {
    updateStyles('style', 'textColor', color);
    execCommand('foreColor', color);
  };

  const handleAlign = (align) => {
    updateStyles('text', 'textAlign', align);
    execCommand(`justify${align.charAt(0).toUpperCase() + align.slice(1)}`);
  };

  const handleAnimation = (animType) => {
    updateStyles('animation', 'animationType', animType);
  };

  const handleInput = () => {
    if (editorRef.current) {
      setContent(editorRef.current.innerHTML);
    }
    updateActiveFormats();
  };

  const insertLink = () => {
    const url = prompt('输入链接 URL:');
    if (url) {
      execCommand('createLink', url);
    }
  };

  const removeLink = () => {
    execCommand('unlink');
  };

  const insertCode = () => {
    execCommand('formatBlock', 'pre');
  };

  const generatedStyles = getGeneratedStyles();
  const animationStyle = animation.animationType !== 'none'
    ? `${animation.animationType} ${animation.animationDuration}s ${animation.animationTiming} ${animation.animationDelay}s ${animation.animationIteration === 'infinite' ? 'infinite' : animation.animationIteration}`
    : 'none';

  return (
    <div className="text-editor">
      <div className="editor-toolbar">
        <div className="toolbar-group">
          <select 
            value={text.fontFamily} 
            onChange={handleFontFamily}
            className="font-select"
          >
            {fontFamilies.map(font => (
              <option key={font} value={font} style={{ fontFamily: font }}>
                {font.split(',')[0]}
              </option>
            ))}
          </select>
          <select 
            value={text.fontSize} 
            onChange={handleFontSize}
            className="size-select"
          >
            {fontSizes.map(size => (
              <option key={size} value={size}>{size}px</option>
            ))}
          </select>
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-group">
          <button
            className={`toolbar-btn ${activeFormats.bold ? 'active' : ''}`}
            onClick={() => execCommand('bold')}
            title="Bold"
          >
            <FaBold />
          </button>
          <button
            className={`toolbar-btn ${activeFormats.italic ? 'active' : ''}`}
            onClick={() => execCommand('italic')}
            title="Italic"
          >
            <FaItalic />
          </button>
          <button
            className={`toolbar-btn ${activeFormats.underline ? 'active' : ''}`}
            onClick={() => execCommand('underline')}
            title="Underline"
          >
            <FaUnderline />
          </button>
          <button
            className={`toolbar-btn ${activeFormats.strikethrough ? 'active' : ''}`}
            onClick={() => execCommand('strikeThrough')}
            title="Strikethrough"
          >
            <FaStrikethrough />
          </button>
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-group">
          <button
            className={`toolbar-btn ${text.textAlign === 'left' ? 'active' : ''}`}
            onClick={() => handleAlign('left')}
            title="Align Left"
          >
            <FaAlignLeft />
          </button>
          <button
            className={`toolbar-btn ${text.textAlign === 'center' ? 'active' : ''}`}
            onClick={() => handleAlign('center')}
            title="Align Center"
          >
            <FaAlignCenter />
          </button>
          <button
            className={`toolbar-btn ${text.textAlign === 'right' ? 'active' : ''}`}
            onClick={() => handleAlign('right')}
            title="Align Right"
          >
            <FaAlignRight />
          </button>
          <button
            className={`toolbar-btn ${text.textAlign === 'justify' ? 'active' : ''}`}
            onClick={() => handleAlign('justify')}
            title="Justify"
          >
            <FaAlignJustify />
          </button>
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-group">
          <button
            className="toolbar-btn"
            onClick={() => execCommand('insertUnorderedList')}
            title="Bullet List"
          >
            <FaListUl />
          </button>
          <button
            className="toolbar-btn"
            onClick={() => execCommand('insertOrderedList')}
            title="Numbered List"
          >
            <FaListOl />
          </button>
          <button
            className="toolbar-btn"
            onClick={() => execCommand('formatBlock', 'blockquote')}
            title="Quote"
          >
            <FaQuoteRight />
          </button>
          <button
            className="toolbar-btn"
            onClick={insertCode}
            title="Code Block"
          >
            <FaCode />
          </button>
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-group">
          <button
            className="toolbar-btn"
            onClick={insertLink}
            title="Insert Link"
          >
            <FaLink />
          </button>
          <button
            className="toolbar-btn"
            onClick={removeLink}
            title="Remove Link"
          >
            <FaUnlink />
          </button>
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-group">
          <button
            className="toolbar-btn"
            onClick={() => execCommand('undo')}
            title="Undo"
          >
            <FaUndo />
          </button>
          <button
            className="toolbar-btn"
            onClick={() => execCommand('redo')}
            title="Redo"
          >
            <FaRedo />
          </button>
        </div>

        <div className="toolbar-divider" />

        <div className="toolbar-group color-picker-group">
          <ColorPicker
            label="Text Color"
            value={style.textColor}
            onChange={handleColorChange}
          />
        </div>
      </div>

      <div className="editor-content-area">
        <div
          ref={editorRef}
          className="editor-content"
          contentEditable
          dir="ltr"
          onInput={handleInput}
          onSelect={updateActiveFormats}
          style={{
            ...generatedStyles,
            animation: animationStyle,
            minHeight: '200px',
            direction: 'ltr',
          }}
          dangerouslySetInnerHTML={{ __html: content }}
        />
      </div>

      <div className="animation-controls">
        <h4>Text Animation</h4>
        <div className="animation-buttons">
          {['none', 'fadeIn', 'slideInLeft', 'slideInRight', 'bounce', 'pulse'].map(anim => (
            <button
              key={anim}
              className={`anim-btn ${animation.animationType === anim ? 'active' : ''}`}
              onClick={() => handleAnimation(anim)}
            >
              {anim === 'none' ? 'None' : anim}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TextEditor;
