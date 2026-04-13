/**
 * BaseComponentPage - 基础组件页面
 *
 * 这是默认页面，展示基础 div 元素的自定义功能。
 * 包含完整的 Sidebar 和 DisplayArea 集成。
 */

import React from 'react';
import Sidebar from '../components/Sidebar';
import DisplayArea from '../components/DisplayArea';
import NavigationButtons from '../components/NavigationButtons';
import { useBuilder } from '../context/BuilderContext';

function BaseComponentPage() {
  const { state } = useBuilder();
  const { text } = state;

  return (
    <div className="app-container">
      {/* 侧边栏 - 包含所有自定义选项 */}
      <Sidebar />

      {/* 主内容区域 */}
      <main className="main-content">
        {/* 页面标题 */}
        <div className="page-header">
          <h1>基础组件 (Base Component)</h1>
          <p>
            通过左侧边栏自定义基础 div 元素的各项属性，
            包括布局、样式、图片、文本和动画效果。
          </p>
        </div>

        {/* 组件显示区域 - 实时预览 */}
        <DisplayArea componentType="base" />

        {/* 当前设置摘要 */}
        <div
          style={{
            marginTop: '20px',
            padding: '20px',
            background: 'white',
            borderRadius: '8px',
            boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
          }}
        >
          <h3 style={{ marginBottom: '15px', color: '#333' }}>
            当前设置摘要
          </h3>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '10px',
              fontSize: '0.9rem',
              color: '#666',
            }}
          >
            <div>
              <strong>文本内容:</strong>{' '}
              {text.content.length > 30
                ? text.content.substring(0, 30) + '...'
                : text.content}
            </div>
            <div>
              <strong>字体:</strong> {text.fontFamily.split(',')[0]}
            </div>
            <div>
              <strong>字体大小:</strong> {text.fontSize}px
            </div>
            <div>
              <strong>对齐方式:</strong> {text.textAlign}
            </div>
          </div>
        </div>

        {/* 导航按钮 */}
        <NavigationButtons />
      </main>
    </div>
  );
}

export default BaseComponentPage;
