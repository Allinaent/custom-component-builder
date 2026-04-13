/**
 * ButtonSidebar 组件 - 按钮专用自定义面板
 * 
 * 这个组件提供专门针对按钮属性的自定义选项，
 * 包括按钮文本、颜色、尺寸、边距等。
 */

import React from 'react';
import { useBuilder } from '../context/BuilderContext';
import { FaMousePointer, FaChevronDown, FaChevronUp } from 'react-icons/fa';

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

function ButtonSidebar() {
  const { state, updateButton, updateLayout, updateAnimation } = useBuilder();
  const { button, layout, animation } = state;

  return (
    <aside className="sidebar" role="complementary" aria-label="按钮属性面板">
      <div className="sidebar-header">
        <h2><FaMousePointer style={{ marginRight: '8px' }} />按钮构建器</h2>
        <p style={{ fontSize: '0.85rem', opacity: 0.9, marginTop: '5px' }}>
          自定义你的按钮组件
        </p>
      </div>

      {/* 按钮内容设置 */}
      <CollapsibleSection title="按钮内容" icon={FaMousePointer}>
        <div className="form-group">
          <label>按钮文本</label>
          <input
            type="text"
            className="form-control"
            value={button.text}
            onChange={(e) => updateButton('text', e.target.value)}
            placeholder="输入按钮文本"
          />
        </div>
      </CollapsibleSection>

      {/* 按钮样式 */}
      <CollapsibleSection title="按钮样式" icon={FaMousePointer}>
        <ColorPicker
          label="背景颜色"
          value={button.backgroundColor}
          onChange={(value) => updateButton('backgroundColor', value)}
        />

        <ColorPicker
          label="文本颜色"
          value={button.textColor}
          onChange={(value) => updateButton('textColor', value)}
        />

        <RangeInput
          label="字体大小"
          value={button.fontSize}
          min={10}
          max={48}
          onChange={(value) => updateButton('fontSize', value)}
        />

        <RangeInput
          label="水平内边距 (Padding X)"
          value={button.paddingX}
          min={0}
          max={60}
          onChange={(value) => updateButton('paddingX', value)}
        />

        <RangeInput
          label="垂直内边距 (Padding Y)"
          value={button.paddingY}
          min={0}
          max={40}
          onChange={(value) => updateButton('paddingY', value)}
        />

        <RangeInput
          label="圆角 (Border Radius)"
          value={button.borderRadius}
          min={0}
          max={50}
          onChange={(value) => updateButton('borderRadius', value)}
        />

        <RangeInput
          label="边框宽度"
          value={button.borderWidth}
          min={0}
          max={10}
          onChange={(value) => updateButton('borderWidth', value)}
        />

        <ColorPicker
          label="边框颜色"
          value={button.borderColor}
          onChange={(value) => updateButton('borderColor', value)}
        />
      </CollapsibleSection>

      {/* 外边距设置 */}
      <CollapsibleSection title="外边距 (Margin)" icon={FaMousePointer}>
        <div className="form-group">
          <label>上下边距</label>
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
          <label>左右边距</label>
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
      </CollapsibleSection>

      {/* 动画设置 */}
      <CollapsibleSection title="动画效果" icon={FaMousePointer}>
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
          </>
        )}
      </CollapsibleSection>
    </aside>
  );
}

export default ButtonSidebar;
