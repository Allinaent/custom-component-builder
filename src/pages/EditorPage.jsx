/**
 * EditorPage - 富文本编辑器页面
 *
 * 这个页面提供完整的富文本编辑功能，
 * 包含图标集成、字体选择、动画等高级功能。
 */

import React from 'react';
import { EditorSidebar, RichTextDisplay } from '../components/RichTextEditor';
import NavigationButtons from '../components/NavigationButtons';
import { useBuilder } from '../context/BuilderContext';

function EditorPage() {
  const { state } = useBuilder();
  const { text } = state;

  return (
    <div className="app-container">
      {/* 富文本编辑器专用侧边栏 */}
      <EditorSidebar />

      {/* 主内容区域 */}
      <main className="main-content">
        {/* 页面标题 */}
        <div className="page-header">
          <h1>富文本编辑器 (Rich Text Editor)</h1>
          <p>
            使用功能强大的富文本编辑器创建格式化内容。
            支持图标、多种字体、颜色和动画效果。
          </p>
        </div>

        {/* 富文本编辑显示区域 */}
        <RichTextDisplay />

        {/* 功能说明 */}
        <div
          style={{
            marginTop: '20px',
            padding: '20px',
            background: '#e8f5e9',
            borderRadius: '8px',
            borderLeft: '4px solid #4caf50',
          }}
        >
          <h4 style={{ marginBottom: '10px', color: '#2e7d32' }}>
            ✨ 编辑器功能
          </h4>
          <ul style={{ color: '#555', lineHeight: 1.8, paddingLeft: '20px' }}>
            <li>支持粗体、斜体、下划线、删除线等文本格式</li>
            <li>设置标题层级 (H1-H6)</li>
            <li>创建有序和无序列表</li>
            <li>调整文本对齐方式和缩进</li>
            <li>插入链接和图片</li>
            <li>使用左侧边栏自定义字体和颜色</li>
          </ul>
        </div>

        {/* 导航按钮 */}
        <NavigationButtons />
      </main>
    </div>
  );
}

export default EditorPage;
