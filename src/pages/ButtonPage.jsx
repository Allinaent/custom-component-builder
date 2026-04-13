/**
 * ButtonPage - 按钮组件页面
 *
 * 这个页面专门用于自定义按钮组件，
 * 提供按钮特定的属性设置，如文本、颜色、尺寸等。
 */

import React from 'react';
import ButtonSidebar from '../components/ButtonSidebar';
import DisplayArea from '../components/DisplayArea';
import NavigationButtons from '../components/NavigationButtons';
import { useBuilder } from '../context/BuilderContext';

function ButtonPage() {
  const { state } = useBuilder();
  const { button, layout } = state;

  return (
    <div className="app-container">
      {/* 按钮专用侧边栏 */}
      <ButtonSidebar />

      {/* 主内容区域 */}
      <main className="main-content">
        {/* 页面标题 */}
        <div className="page-header">
          <h1>按钮组件 (Button Component)</h1>
          <p>
            自定义按钮的文本、颜色、尺寸和动画效果。
            按钮支持悬停交互效果。
          </p>
        </div>

        {/* 按钮显示区域 */}
        <DisplayArea componentType="button" />

        {/* 按钮代码预览 */}
        <div
          style={{
            marginTop: '20px',
            padding: '20px',
            background: '#f8f9fa',
            borderRadius: '8px',
            border: '1px solid #e0e0e0',
          }}
        >
          <h3 style={{ marginBottom: '15px', color: '#333' }}>
            生成的 CSS 代码
          </h3>
          <pre
            style={{
              background: '#2d2d2d',
              color: '#f8f8f2',
              padding: '15px',
              borderRadius: '4px',
              overflow: 'auto',
              fontSize: '0.85rem',
              lineHeight: 1.5,
            }}
          >
{`.custom-button {
  background-color: ${button.backgroundColor};
  color: ${button.textColor};
  font-size: ${button.fontSize}px;
  padding: ${button.paddingY}px ${button.paddingX}px;
  border-radius: ${button.borderRadius}px;
  border: ${button.borderWidth}px solid ${button.borderColor};
  margin: ${layout.marginTop}px ${layout.marginRight}px ${layout.marginBottom}px ${layout.marginLeft}px;
  cursor: pointer;
  transition: all 0.3s ease;
}

.custom-button:hover {
  opacity: 0.8;
  transform: scale(1.05);
}`}
          </pre>
        </div>

        {/* 导航按钮 */}
        <NavigationButtons />
      </main>
    </div>
  );
}

export default ButtonPage;
