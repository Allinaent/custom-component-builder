/**
 * RichTextEditor 组件 - 富文本编辑器
 *
 * 这个组件实现富文本格式功能，包含图标集成、字体选择、动画选项等。
 * 使用 textarea 实现简单可靠的文本编辑（避免 RTL 问题）。
 */

import React from 'react';
import { useBuilder } from '../context/BuilderContext';
import {
  FaEdit,
  FaFont,
  FaPalette,
  FaMagic,
  FaChevronDown,
  FaChevronUp,
  FaHeading
} from 'react-icons/fa';

// 可折叠分组组件
function CollapsibleSection({ title, icon: Icon, children, defaultOpen = true }) {
  const [isOpen, setIsOpen] = React.useState(defaultOpen);

  return (
    <div className="sidebar-section">
      <div
        className="section-header"
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        tabIndex={0}
      >
        <h3>
          <Icon style={{ marginRight: '8px' }} />
          {title}
        </h3>
        {isOpen ? <FaChevronUp /> : <FaChevronDown />}
      </div>
      {isOpen && (
        <div className="section-content">
          {children}
        </div>
      )}
    </div>
  );
}

// 范围滑块组件
function RangeInput({ label, value, min, max, step = 1, onChange, unit = 'px' }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <input
          type="range"
          className="range-slider"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
        />
        <span className="range-value">{value}{unit}</span>
      </div>
    </div>
  );
}

// 颜色选择器组件
function ColorPicker({ label, value, onChange }) {
  return (
    <div className="form-group">
      <label>{label}</label>
      <div className="color-picker-wrapper">
        <input
          type="color"
          className="color-picker"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
        <span className="color-value">{value}</span>
      </div>
    </div>
  );
}

// 编辑器侧边栏组件
function EditorSidebar() {
  const { state, updateText, updateStyle, updateAnimation } = useBuilder();
  const { text, style, animation } = state;

  const fontFamilies = [
    { value: 'Roboto, sans-serif', label: 'Roboto' },
    { value: 'Arial, sans-serif', label: 'Arial' },
    { value: 'Georgia, serif', label: 'Georgia' },
    { value: 'Times New Roman, serif', label: 'Times New Roman' },
    { value: 'Courier New, monospace', label: 'Courier New' },
    { value: 'Verdana, sans-serif', label: 'Verdana' },
    { value: 'Helvetica, sans-serif', label: 'Helvetica' },
    { value: '"Microsoft YaHei", sans-serif', label: '微软雅黑' },
    { value: '"PingFang SC", sans-serif', label: '苹方' },
  ];

  return (
    <aside className="sidebar" role="complementary" aria-label="富文本编辑器属性面板">
      <div className="sidebar-header">
        <h2><FaEdit style={{ marginRight: '8px' }} />富文本编辑器</h2>
        <p style={{ fontSize: '0.85rem', opacity: 0.9, marginTop: '5px' }}>
          创建和编辑富文本内容
        </p>
      </div>

      {/* 字体设置 */}
      <CollapsibleSection title="字体设置" icon={FaFont}>
        <div className="form-group">
          <label>字体族 (Font Family)</label>
          <select
            className="form-control"
            value={text.fontFamily}
            onChange={(e) => updateText('fontFamily', e.target.value)}
          >
            {fontFamilies.map(font => (
              <option key={font.value} value={font.value}>{font.label}</option>
            ))}
          </select>
        </div>

        <RangeInput
          label="字体大小"
          value={text.fontSize}
          min={10}
          max={72}
          onChange={(value) => updateText('fontSize', value)}
        />

        <div className="form-group">
          <label>字重 (Font Weight)</label>
          <select
            className="form-control"
            value={text.fontWeight}
            onChange={(e) => updateText('fontWeight', e.target.value)}
          >
            <option value="normal">正常</option>
            <option value="bold">粗体</option>
            <option value="lighter">细体</option>
            <option value="100">100 - Thin</option>
            <option value="200">200 - Extra Light</option>
            <option value="300">300 - Light</option>
            <option value="400">400 - Normal</option>
            <option value="500">500 - Medium</option>
            <option value="600">600 - Semi Bold</option>
            <option value="700">700 - Bold</option>
            <option value="800">800 - Extra Bold</option>
            <option value="900">900 - Black</option>
          </select>
        </div>

        <RangeInput
          label="行高"
          value={text.lineHeight}
          min={1}
          max={3}
          step={0.1}
          onChange={(value) => updateText('lineHeight', value)}
          unit=""
        />

        <RangeInput
          label="字间距"
          value={text.letterSpacing}
          min={-5}
          max={10}
          onChange={(value) => updateText('letterSpacing', value)}
        />
      </CollapsibleSection>

      {/* 颜色设置 */}
      <CollapsibleSection title="颜色设置" icon={FaPalette}>
        <ColorPicker
          label="文本颜色"
          value={style.textColor}
          onChange={(value) => updateStyle('textColor', value)}
        />

        <ColorPicker
          label="背景颜色"
          value={style.backgroundColor}
          onChange={(value) => updateStyle('backgroundColor', value)}
        />
      </CollapsibleSection>

      {/* 对齐方式 */}
      <CollapsibleSection title="对齐方式" icon={FaHeading}>
        <div className="form-group">
          <label>文本对齐</label>
          <select
            className="form-control"
            value={text.textAlign}
            onChange={(e) => updateText('textAlign', e.target.value)}
          >
            <option value="left">左对齐</option>
            <option value="center">居中</option>
            <option value="right">右对齐</option>
            <option value="justify">两端对齐</option>
          </select>
        </div>

        <div className="form-group">
          <label>文本转换</label>
          <select
            className="form-control"
            value={text.textTransform}
            onChange={(e) => updateText('textTransform', e.target.value)}
          >
            <option value="none">无</option>
            <option value="uppercase">大写</option>
            <option value="lowercase">小写</option>
            <option value="capitalize">首字母大写</option>
          </select>
        </div>
      </CollapsibleSection>

      {/* 动画效果 */}
      <CollapsibleSection title="动画效果" icon={FaMagic}>
        <div className="form-group">
          <label>动画类型</label>
          <select
            className="form-control"
            value={animation.type}
            onChange={(e) => updateAnimation('type', e.target.value)}
          >
            <option value="none">无动画</option>
            <option value="fadeIn">淡入</option>
            <option value="slideIn">滑入</option>
            <option value="pulse">脉冲</option>
            <option value="bounce">弹跳</option>
          </select>
        </div>

        {animation.type !== 'none' && (
          <>
            <RangeInput
              label="动画时长"
              value={animation.duration}
              min={0.1}
              max={5}
              step={0.1}
              onChange={(value) => updateAnimation('duration', value)}
              unit="s"
            />

            <RangeInput
              label="延迟"
              value={animation.delay}
              min={0}
              max={5}
              step={0.1}
              onChange={(value) => updateAnimation('delay', value)}
              unit="s"
            />

            <div className="form-group">
              <label>迭代次数</label>
              <select
                className="form-control"
                value={animation.iterationCount}
                onChange={(e) => updateAnimation('iterationCount', e.target.value)}
              >
                <option value={1}>1 次</option>
                <option value={2}>2 次</option>
                <option value={3}>3 次</option>
                <option value={5}>5 次</option>
                <option value="infinite">无限循环</option>
              </select>
            </div>
          </>
        )}
      </CollapsibleSection>
    </aside>
  );
}

// 富文本编辑器显示组件 - 使用 textarea 避免 RTL 问题
function RichTextDisplay() {
  const { state, updateText } = useBuilder();
  const { text, style, animation } = state;

  const handleChange = (e) => {
    updateText('content', e.target.value);
  };

  const containerStyle = {
    backgroundColor: style.backgroundColor,
    color: style.textColor,
    fontFamily: text.fontFamily,
    borderRadius: '8px',
    padding: '20px',
    minHeight: '400px',
    animation: animation.type !== 'none'
      ? `${animation.type} ${animation.duration}s ${animation.delay}s ${animation.iterationCount} both`
      : 'none',
  };

  const textareaStyle = {
    width: '100%',
    minHeight: '350px',
    padding: '15px',
    border: '1px solid #ddd',
    borderRadius: '4px',
    outline: 'none',
    fontSize: `${text.fontSize}px`,
    lineHeight: text.lineHeight,
    textAlign: text.textAlign,
    letterSpacing: `${text.letterSpacing}px`,
    textTransform: text.textTransform,
    fontWeight: text.fontWeight,
    fontFamily: text.fontFamily,
    color: style.textColor,
    backgroundColor: 'white',
    resize: 'vertical',
    direction: 'ltr',
  };

  // 预览区域样式
  const previewStyle = {
    marginTop: '20px',
    padding: '15px',
    border: '1px dashed #ccc',
    borderRadius: '4px',
    backgroundColor: 'rgba(255,255,255,0.5)',
    fontSize: `${text.fontSize}px`,
    lineHeight: text.lineHeight,
    textAlign: text.textAlign,
    letterSpacing: `${text.letterSpacing}px`,
    textTransform: text.textTransform,
    fontWeight: text.fontWeight,
    fontFamily: text.fontFamily,
    color: style.textColor,
    whiteSpace: 'pre-wrap',
    wordWrap: 'break-word',
    direction: 'ltr',
  };

  return (
    <div style={containerStyle} className={`animate-${animation.type}`}>
      <textarea
        value={text.content}
        onChange={handleChange}
        style={textareaStyle}
        placeholder="在此输入文本内容..."
        dir="ltr"
        lang="zh-CN"
      />
      <div style={{ marginTop: '20px' }}>
        <h4 style={{ marginBottom: '10px', color: '#666' }}>预览:</h4>
        <div style={previewStyle}>
          {text.content || '预览区域'}
        </div>
      </div>
    </div>
  );
}

// 主富文本编辑器组件
function RichTextEditor() {
  return (
    <div className="app-container">
      <EditorSidebar />
      <main className="main-content">
        <div className="page-header">
          <h1>富文本编辑器</h1>
          <p>使用下方编辑器创建和格式化文本内容</p>
        </div>
        <RichTextDisplay />
      </main>
    </div>
  );
}

export default RichTextEditor;
export { EditorSidebar, RichTextDisplay };
