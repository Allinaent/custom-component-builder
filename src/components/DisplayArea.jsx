/**
 * DisplayArea 组件 - 组件渲染展示区
 * 
 * 这个组件负责根据 Sidebar 的选择动态渲染组件，
 * 实时反映用户对组件属性的调整。
 * 支持多种组件类型的预览。
 */

import React from 'react';
import { useBuilder } from '../context/BuilderContext';

/**
 * 获取动画样式
 * @param {Object} animation - 动画配置对象
 * @returns {Object} CSS 动画样式
 */
function getAnimationStyles(animation) {
  if (animation.type === 'none') return {};
  
  return {
    animationName: animation.type,
    animationDuration: `${animation.duration}s`,
    animationDelay: `${animation.delay}s`,
    animationIterationCount: animation.iterationCount,
    animationFillMode: 'both',
  };
}

/**
 * 基础组件渲染器
 * 根据当前状态渲染基础 div 元素
 */
export function BaseComponent() {
  const { state } = useBuilder();
  const { layout, style, text, image, animation } = state;

  // 构建组件样式
  const componentStyle = {
    // 布局样式
    marginTop: `${layout.marginTop}px`,
    marginBottom: `${layout.marginBottom}px`,
    marginLeft: `${layout.marginLeft}px`,
    marginRight: `${layout.marginRight}px`,
    paddingTop: `${layout.paddingTop}px`,
    paddingBottom: `${layout.paddingBottom}px`,
    paddingLeft: `${layout.paddingLeft}px`,
    paddingRight: `${layout.paddingRight}px`,
    width: layout.width,
    height: layout.height,
    
    // 样式属性
    backgroundColor: style.backgroundColor,
    color: style.textColor,
    borderRadius: `${style.borderRadius}px`,
    borderWidth: `${style.borderWidth}px`,
    borderColor: style.borderColor,
    borderStyle: style.borderStyle,
    boxShadow: style.boxShadow,
    
    // 文本样式
    fontFamily: text.fontFamily,
    fontSize: `${text.fontSize}px`,
    fontWeight: text.fontWeight,
    lineHeight: text.lineHeight,
    textAlign: text.textAlign,
    letterSpacing: `${text.letterSpacing}px`,
    textTransform: text.textTransform,
    
    // 动画
    ...getAnimationStyles(animation),
    
    // 其他
    overflow: 'hidden',
    transition: 'all 0.3s ease',
  };

  return (
    <div style={componentStyle} className={`animate-${animation.type}`}>
      {image.src && (
        <img
          src={image.src}
          alt={image.alt}
          style={{
            width: image.width,
            height: image.height,
            objectFit: image.objectFit,
            borderRadius: `${image.borderRadius}px`,
            marginBottom: '15px',
          }}
        />
      )}
      <div dangerouslySetInnerHTML={{ __html: text.content.replace(/\n/g, '<br/>') }} />
    </div>
  );
}

/**
 * 按钮组件渲染器
 * 专门用于渲染和自定义按钮
 */
export function ButtonComponent() {
  const { state } = useBuilder();
  const { button, layout, animation } = state;

  const buttonStyle = {
    // 布局
    marginTop: `${layout.marginTop}px`,
    marginBottom: `${layout.marginBottom}px`,
    marginLeft: `${layout.marginLeft}px`,
    marginRight: `${layout.marginRight}px`,
    
    // 按钮特定样式
    backgroundColor: button.backgroundColor,
    color: button.textColor,
    fontSize: `${button.fontSize}px`,
    padding: `${button.paddingY}px ${button.paddingX}px`,
    borderRadius: `${button.borderRadius}px`,
    borderWidth: `${button.borderWidth}px`,
    borderColor: button.borderColor,
    borderStyle: 'solid',
    cursor: 'pointer',
    transition: 'all 0.3s ease',
    ...getAnimationStyles(animation),
  };

  return (
    <button 
      style={buttonStyle} 
      className={`animate-${animation.type}`}
      onMouseEnter={(e) => {
        e.target.style.opacity = '0.8';
        e.target.style.transform = 'scale(1.05)';
      }}
      onMouseLeave={(e) => {
        e.target.style.opacity = '1';
        e.target.style.transform = 'scale(1)';
      }}
    >
      {button.text}
    </button>
  );
}

/**
 * 卡片组件渲染器
 * 展示卡片布局
 */
export function CardComponent() {
  const { state, updateText } = useBuilder();
  const { layout, style, text, image, animation } = state;

  const cardStyle = {
    marginTop: `${layout.marginTop}px`,
    marginBottom: `${layout.marginBottom}px`,
    marginLeft: `${layout.marginLeft}px`,
    marginRight: `${layout.marginRight}px`,
    paddingTop: `${layout.paddingTop}px`,
    paddingBottom: `${layout.paddingBottom}px`,
    paddingLeft: `${layout.paddingLeft}px`,
    paddingRight: `${layout.paddingRight}px`,
    width: layout.width === 'auto' ? '300px' : layout.width,
    backgroundColor: style.backgroundColor,
    color: style.textColor,
    borderRadius: `${style.borderRadius}px`,
    borderWidth: `${style.borderWidth}px`,
    borderColor: style.borderColor,
    borderStyle: style.borderStyle,
    boxShadow: style.boxShadow,
    fontFamily: text.fontFamily,
    ...getAnimationStyles(animation),
  };

  // 将内容分割为标题和内容两部分
  const lines = text.content.split('\n').filter(line => line.trim() !== '');
  const title = lines[0] || '卡片标题';
  const description = lines.slice(1).join('\n') || '卡片内容描述...';

  const handleTitleChange = (e) => {
    const newTitle = e.target.value;
    const newContent = [newTitle, ...lines.slice(1)].join('\n');
    updateText('content', newContent);
  };

  const handleDescriptionChange = (e) => {
    const newDescription = e.target.value;
    const newContent = [lines[0] || '卡片标题', newDescription].join('\n');
    updateText('content', newContent);
  };

  return (
    <div style={cardStyle} className={`animate-${animation.type}`}>
      {image.src && (
        <img
          src={image.src}
          alt={image.alt}
          style={{
            width: '100%',
            height: '200px',
            objectFit: image.objectFit,
            borderRadius: `${image.borderRadius}px`,
            marginBottom: '15px',
          }}
        />
      )}
      <input
        type="text"
        value={title}
        onChange={handleTitleChange}
        style={{
          fontSize: `${text.fontSize + 4}px`,
          fontWeight: 'bold',
          marginBottom: '10px',
          textAlign: text.textAlign,
          width: '100%',
          border: 'none',
          background: 'transparent',
          color: style.textColor,
          fontFamily: text.fontFamily,
          outline: 'none',
        }}
        placeholder="卡片标题"
      />
      <textarea
        value={description}
        onChange={handleDescriptionChange}
        style={{
          fontSize: `${text.fontSize}px`,
          lineHeight: text.lineHeight,
          textAlign: text.textAlign,
          width: '100%',
          minHeight: '80px',
          border: 'none',
          background: 'transparent',
          color: style.textColor,
          fontFamily: text.fontFamily,
          outline: 'none',
          resize: 'vertical',
        }}
        placeholder="卡片内容描述..."
      />
    </div>
  );
}

/**
 * 输入框组件渲染器
 */
export function InputComponent() {
  const { state } = useBuilder();
  const { layout, style, text, animation } = state;

  const inputStyle = {
    marginTop: `${layout.marginTop}px`,
    marginBottom: `${layout.marginBottom}px`,
    marginLeft: `${layout.marginLeft}px`,
    marginRight: `${layout.marginRight}px`,
    padding: `${layout.paddingTop}px ${layout.paddingLeft}px`,
    width: layout.width === 'auto' ? '300px' : layout.width,
    backgroundColor: style.backgroundColor,
    color: style.textColor,
    borderRadius: `${style.borderRadius}px`,
    borderWidth: `${style.borderWidth}px`,
    borderColor: style.borderColor,
    borderStyle: style.borderStyle,
    fontFamily: text.fontFamily,
    fontSize: `${text.fontSize}px`,
    ...getAnimationStyles(animation),
  };

  return (
    <input
      type="text"
      style={inputStyle}
      className={`animate-${animation.type}`}
      placeholder={text.content || '请输入内容...'}
      readOnly
    />
  );
}

/**
 * 主显示区域组件
 * 根据当前活动组件类型渲染对应的组件
 */
function DisplayArea({ componentType = 'base' }) {
  const { state } = useBuilder();
  const { animation } = state;

  // 根据组件类型渲染对应组件
  const renderComponent = () => {
    switch (componentType) {
      case 'button':
        return <ButtonComponent />;
      case 'card':
        return <CardComponent />;
      case 'input':
        return <InputComponent />;
      case 'base':
      default:
        return <BaseComponent />;
    }
  };

  return (
    <div className="display-area" role="main" aria-label="组件预览区域">
      {renderComponent()}
    </div>
  );
}

export default DisplayArea;
