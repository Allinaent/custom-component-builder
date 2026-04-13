/**
 * CardPage - 卡片组件页面
 *
 * 这个页面展示卡片布局的自定义功能，
 * 包括图片、标题、内容的样式调整。
 */

import React from 'react';
import Sidebar from '../components/Sidebar';
import DisplayArea from '../components/DisplayArea';
import NavigationButtons from '../components/NavigationButtons';
import { useBuilder } from '../context/BuilderContext';

function CardPage() {
  const { state } = useBuilder();
  const { layout, style, text, image } = state;

  return (
    <div className="app-container">
      {/* 侧边栏 */}
      <Sidebar />

      {/* 主内容区域 */}
      <main className="main-content">
        {/* 页面标题 */}
        <div className="page-header">
          <h1>卡片组件 (Card Component)</h1>
          <p>
            创建漂亮的卡片布局，支持图片、标题和内容。
            使用左侧边栏自定义卡片样式。
          </p>
        </div>

        {/* 卡片显示区域 */}
        <DisplayArea componentType="card" />

        {/* 使用提示 */}
        <div
          style={{
            marginTop: '20px',
            padding: '20px',
            background: '#e3f2fd',
            borderRadius: '8px',
            borderLeft: '4px solid #2196f3',
          }}
        >
          <h4 style={{ marginBottom: '10px', color: '#1976d2' }}>
            💡 使用提示
          </h4>
          <ul style={{ color: '#555', lineHeight: 1.8, paddingLeft: '20px' }}>
            <li>上传图片来创建图文卡片</li>
            <li>第一行文本将作为卡片标题</li>
            <li>后续文本将作为卡片内容</li>
            <li>调整圆角和阴影来创建不同风格的卡片</li>
          </ul>
        </div>

        {/* 导航按钮 */}
        <NavigationButtons />
      </main>
    </div>
  );
}

export default CardPage;
