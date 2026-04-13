/**
 * Sidebar 组件 - 属性自定义面板
 * 
 * 这个组件提供对所有组件属性的自定义选项，
 * 分为五个主要分组：Layout、Style、Image、Text、Animation
 * 使用 React state 与 display area 进行实时通信
 */

import React, { useState } from 'react';
import { useBuilder } from '../context/BuilderContext';
import { 
  FaChevronDown, 
  FaChevronUp, 
  FaLayerGroup, 
  FaPaintBrush, 
  FaImage, 
  FaFont, 
  FaMagic,
  FaUpload,
  FaTimes
} from 'react-icons/fa';

// 可折叠分组的通用组件
function CollapsibleSection({ title, icon: Icon, children, defaultOpen = true }) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className="sidebar-section">
      <div 
        className="section-header" 
        onClick={() => setIsOpen(!isOpen)}
        role="button"
        tabIndex={0}
        aria-expanded={isOpen}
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
          aria-label={label}
        />
        <span className="color-value">{value}</span>
      </div>
    </div>
  );
}

// Layout 分组组件
function LayoutSection() {
  const { state, updateLayout } = useBuilder();
  const { layout } = state;

  return (
    <CollapsibleSection title="布局 (Layout)" icon={FaLayerGroup}>
      {/* Margin 设置 */}
      <div className="form-group">
        <label>外边距 - 上下 (Margin Top/Bottom)</label>
        <div className="dual-input">
          <input
            type="number"
            className="form-control"
            placeholder="Top"
            value={layout.marginTop}
            onChange={(e) => updateLayout('marginTop', Number(e.target.value))}
          />
          <input
            type="number"
            className="form-control"
            placeholder="Bottom"
            value={layout.marginBottom}
            onChange={(e) => updateLayout('marginBottom', Number(e.target.value))}
          />
        </div>
      </div>

      <div className="form-group">
        <label>外边距 - 左右 (Margin Left/Right)</label>
        <div className="dual-input">
          <input
            type="number"
            className="form-control"
            placeholder="Left"
            value={layout.marginLeft}
            onChange={(e) => updateLayout('marginLeft', Number(e.target.value))}
          />
          <input
            type="number"
            className="form-control"
            placeholder="Right"
            value={layout.marginRight}
            onChange={(e) => updateLayout('marginRight', Number(e.target.value))}
          />
        </div>
      </div>

      {/* Padding 设置 */}
      <div className="form-group">
        <label>内边距 - 上下 (Padding Top/Bottom)</label>
        <div className="dual-input">
          <input
            type="number"
            className="form-control"
            placeholder="Top"
            value={layout.paddingTop}
            onChange={(e) => updateLayout('paddingTop', Number(e.target.value))}
          />
          <input
            type="number"
            className="form-control"
            placeholder="Bottom"
            value={layout.paddingBottom}
            onChange={(e) => updateLayout('paddingBottom', Number(e.target.value))}
          />
        </div>
      </div>

      <div className="form-group">
        <label>内边距 - 左右 (Padding Left/Right)</label>
        <div className="dual-input">
          <input
            type="number"
            className="form-control"
            placeholder="Left"
            value={layout.paddingLeft}
            onChange={(e) => updateLayout('paddingLeft', Number(e.target.value))}
          />
          <input
            type="number"
            className="form-control"
            placeholder="Right"
            value={layout.paddingRight}
            onChange={(e) => updateLayout('paddingRight', Number(e.target.value))}
          />
        </div>
      </div>

      {/* 尺寸设置 */}
      <div className="form-group">
        <label>宽度 (Width)</label>
        <input
          type="text"
          className="form-control"
          value={layout.width}
          onChange={(e) => updateLayout('width', e.target.value)}
          placeholder="auto, 100%, 300px, etc."
        />
      </div>

      <div className="form-group">
        <label>高度 (Height)</label>
        <input
          type="text"
          className="form-control"
          value={layout.height}
          onChange={(e) => updateLayout('height', e.target.value)}
          placeholder="auto, 100%, 200px, etc."
        />
      </div>
    </CollapsibleSection>
  );
}

// Style 分组组件
function StyleSection() {
  const { state, updateStyle } = useBuilder();
  const { style } = state;

  return (
    <CollapsibleSection title="样式 (Style)" icon={FaPaintBrush}>
      <ColorPicker
        label="背景颜色 (Background Color)"
        value={style.backgroundColor}
        onChange={(value) => updateStyle('backgroundColor', value)}
      />

      <ColorPicker
        label="文本颜色 (Text Color)"
        value={style.textColor}
        onChange={(value) => updateStyle('textColor', value)}
      />

      <RangeInput
        label="圆角 (Border Radius)"
        value={style.borderRadius}
        min={0}
        max={50}
        onChange={(value) => updateStyle('borderRadius', value)}
      />

      <RangeInput
        label="边框宽度 (Border Width)"
        value={style.borderWidth}
        min={0}
        max={10}
        onChange={(value) => updateStyle('borderWidth', value)}
      />

      <ColorPicker
        label="边框颜色 (Border Color)"
        value={style.borderColor}
        onChange={(value) => updateStyle('borderColor', value)}
      />

      <div className="form-group">
        <label>边框样式 (Border Style)</label>
        <select
          className="form-control"
          value={style.borderStyle}
          onChange={(e) => updateStyle('borderStyle', e.target.value)}
        >
          <option value="solid">实线 (Solid)</option>
          <option value="dashed">虚线 (Dashed)</option>
          <option value="dotted">点线 (Dotted)</option>
          <option value="double">双线 (Double)</option>
          <option value="none">无 (None)</option>
        </select>
      </div>
    </CollapsibleSection>
  );
}

// Image 分组组件
function ImageSection() {
  const { state, updateImage, uploadImage, removeImage } = useBuilder();
  const { image } = state;

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      uploadImage(file);
    }
  };

  return (
    <CollapsibleSection title="图片 (Image)" icon={FaImage}>
      <div className="form-group">
        <label>图片上传</label>
        <div 
          className={`image-upload-area ${image.src ? 'has-image' : ''}`}
          onClick={() => document.getElementById('image-upload').click()}
        >
          <input
            type="file"
            id="image-upload"
            accept="image/*"
            style={{ display: 'none' }}
            onChange={handleFileChange}
          />
          {image.src ? (
            <div>
              <img src={image.src} alt="Preview" className="image-preview" />
              <button
                className="remove-image-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  removeImage();
                }}
              >
                <FaTimes style={{ marginRight: '5px' }} />
                移除图片
              </button>
            </div>
          ) : (
            <div className="upload-placeholder">
              <FaUpload />
              <p>点击上传图片</p>
              <small>支持 JPG, PNG, GIF 格式</small>
            </div>
          )}
        </div>
      </div>

      {image.src && (
        <>
          <div className="form-group">
            <label>替代文本 (Alt Text)</label>
            <input
              type="text"
              className="form-control"
              value={image.alt}
              onChange={(e) => updateImage('alt', e.target.value)}
              placeholder="图片描述"
            />
          </div>

          <div className="form-group">
            <label>图片宽度</label>
            <input
              type="text"
              className="form-control"
              value={image.width}
              onChange={(e) => updateImage('width', e.target.value)}
              placeholder="100%, 300px, etc."
            />
          </div>

          <div className="form-group">
            <label>适应方式 (Object Fit)</label>
            <select
              className="form-control"
              value={image.objectFit}
              onChange={(e) => updateImage('objectFit', e.target.value)}
            >
              <option value="cover">覆盖 (Cover)</option>
              <option value="contain">包含 (Contain)</option>
              <option value="fill">填充 (Fill)</option>
              <option value="none">原始 (None)</option>
              <option value="scale-down">缩小 (Scale Down)</option>
            </select>
          </div>

          <RangeInput
            label="图片圆角"
            value={image.borderRadius}
            min={0}
            max={50}
            onChange={(value) => updateImage('borderRadius', value)}
          />
        </>
      )}
    </CollapsibleSection>
  );
}

// Text 分组组件
function TextSection() {
  const { state, updateText } = useBuilder();
  const { text } = state;

  const fontFamilies = [
    'Roboto, sans-serif',
    'Arial, sans-serif',
    'Georgia, serif',
    'Times New Roman, serif',
    'Courier New, monospace',
    'Verdana, sans-serif',
    'Helvetica, sans-serif',
  ];

  return (
    <CollapsibleSection title="文本 (Text)" icon={FaFont}>
      <div className="form-group">
        <label>文本内容</label>
        <textarea
          className="form-control"
          rows="3"
          value={text.content}
          onChange={(e) => updateText('content', e.target.value)}
          placeholder="输入文本内容"
        />
      </div>

      <div className="form-group">
        <label>字体 (Font Family)</label>
        <select
          className="form-control"
          value={text.fontFamily}
          onChange={(e) => updateText('fontFamily', e.target.value)}
        >
          {fontFamilies.map(font => (
            <option key={font} value={font}>{font.split(',')[0]}</option>
          ))}
        </select>
      </div>

      <RangeInput
        label="字体大小 (Font Size)"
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
          <option value="normal">正常 (Normal)</option>
          <option value="bold">粗体 (Bold)</option>
          <option value="lighter">细体 (Lighter)</option>
          <option value="100">100</option>
          <option value="200">200</option>
          <option value="300">300</option>
          <option value="400">400</option>
          <option value="500">500</option>
          <option value="600">600</option>
          <option value="700">700</option>
          <option value="800">800</option>
          <option value="900">900</option>
        </select>
      </div>

      <RangeInput
        label="行高 (Line Height)"
        value={text.lineHeight}
        min={1}
        max={3}
        step={0.1}
        onChange={(value) => updateText('lineHeight', value)}
        unit=""
      />

      <div className="form-group">
        <label>文本对齐 (Text Align)</label>
        <select
          className="form-control"
          value={text.textAlign}
          onChange={(e) => updateText('textAlign', e.target.value)}
        >
          <option value="left">左对齐 (Left)</option>
          <option value="center">居中 (Center)</option>
          <option value="right">右对齐 (Right)</option>
          <option value="justify">两端对齐 (Justify)</option>
        </select>
      </div>

      <RangeInput
        label="字间距 (Letter Spacing)"
        value={text.letterSpacing}
        min={-5}
        max={10}
        onChange={(value) => updateText('letterSpacing', value)}
      />

      <div className="form-group">
        <label>文本转换 (Text Transform)</label>
        <select
          className="form-control"
          value={text.textTransform}
          onChange={(e) => updateText('textTransform', e.target.value)}
        >
          <option value="none">无 (None)</option>
          <option value="uppercase">大写 (Uppercase)</option>
          <option value="lowercase">小写 (Lowercase)</option>
          <option value="capitalize">首字母大写 (Capitalize)</option>
        </select>
      </div>
    </CollapsibleSection>
  );
}

// Animation 分组组件
function AnimationSection() {
  const { state, updateAnimation } = useBuilder();
  const { animation } = state;

  const animationTypes = [
    { value: 'none', label: '无动画 (None)' },
    { value: 'fadeIn', label: '淡入 (Fade In)' },
    { value: 'slideIn', label: '滑入 (Slide In)' },
    { value: 'pulse', label: '脉冲 (Pulse)' },
    { value: 'bounce', label: '弹跳 (Bounce)' },
  ];

  return (
    <CollapsibleSection title="动画 (Animation)" icon={FaMagic}>
      <div className="form-group">
        <label>动画类型</label>
        <select
          className="form-control"
          value={animation.type}
          onChange={(e) => updateAnimation('type', e.target.value)}
        >
          {animationTypes.map(type => (
            <option key={type.value} value={type.value}>{type.label}</option>
          ))}
        </select>
      </div>

      {animation.type !== 'none' && (
        <>
          <RangeInput
            label="动画时长 (Duration)"
            value={animation.duration}
            min={0.1}
            max={5}
            step={0.1}
            onChange={(value) => updateAnimation('duration', value)}
            unit="s"
          />

          <RangeInput
            label="延迟 (Delay)"
            value={animation.delay}
            min={0}
            max={5}
            step={0.1}
            onChange={(value) => updateAnimation('delay', value)}
            unit="s"
          />

          <div className="form-group">
            <label>迭代次数 (Iteration Count)</label>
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
  );
}

// 主 Sidebar 组件
function Sidebar() {
  return (
    <aside className="sidebar" role="complementary" aria-label="组件属性面板">
      <div className="sidebar-header">
        <h2>组件构建器</h2>
        <p style={{ fontSize: '0.85rem', opacity: 0.9, marginTop: '5px' }}>
          自定义你的组件
        </p>
      </div>
      
      <LayoutSection />
      <StyleSection />
      <ImageSection />
      <TextSection />
      <AnimationSection />
    </aside>
  );
}

export default Sidebar;
