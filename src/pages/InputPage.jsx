/**
 * InputPage - 输入框组件页面
 *
 * 这个页面用于自定义输入框组件，
 * 包括输入框的样式、尺寸和边框设置。
 */

import React from 'react';
import Sidebar from '../components/Sidebar';
import DisplayArea from '../components/DisplayArea';
import NavigationButtons from '../components/NavigationButtons';
import { useBuilder } from '../context/BuilderContext';

function InputPage() {
  const { state } = useBuilder();
  const { layout, style, text } = state;

  return (
    <div className="app-container">
      {/* 侧边栏 */}
      <Sidebar />

      {/* 主内容区域 */}
      <main className="main-content">
        {/* 页面标题 */}
        <div className="page-header">
          <h1>输入框组件 (Input Component)</h1>
          <p>
            自定义输入框的样式，包括边框、背景、圆角等。
            创建美观的表单输入控件。
          </p>
        </div>

        {/* 输入框显示区域 */}
        <DisplayArea componentType="input" />

        {/* 样式建议 */}
        <div
          style={{
            marginTop: '20px',
            padding: '20px',
            background: '#f3e5f5',
            borderRadius: '8px',
            borderLeft: '4px solid #9c27b0',
          }}
        >
          <h4 style={{ marginBottom: '10px', color: '#7b1fa2' }}>
            🎨 样式建议
          </h4>
          <ul style={{ color: '#555', lineHeight: 1.8, paddingLeft: '20px' }}>
            <li>使用适当的内边距让输入框更易用</li>
            <li>添加圆角让输入框看起来更现代</li>
            <li>设置边框颜色来匹配你的主题</li>
            <li>使用占位符文本提示用户输入内容</li>
          </ul>
        </div>

        {/* 导航按钮 */}
        <NavigationButtons />
      </main>
    </div>
  );
}

export default InputPage;
