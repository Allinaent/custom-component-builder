/**
 * Home.jsx - 应用程序主入口和路由配置
 *
 * 这个文件包含所有路由逻辑，根据 Sidebar 选项在组件页面之间实现导航。
 * 使用 React Router 进行路由管理。
 */

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// 导入各个页面组件
import BaseComponentPage from './BaseComponentPage';
import ButtonPage from './ButtonPage';
import CardPage from './CardPage';
import InputPage from './InputPage';
import EditorPage from './EditorPage';

/**
 * Home 组件 - 应用程序的主组件
 *
 * 定义了所有路由配置，包括：
 * - / - 基础组件页面（默认）
 * - /button - 按钮组件页面
 * - /card - 卡片组件页面
 * - /input - 输入框组件页面
 * - /editor - 富文本编辑器页面
 *
 * 路由与 Sidebar 的选择同步，实现无缝导航。
 */
function Home() {
  return (
    <Routes>
      {/*
        基础组件路由 - 默认页面
        展示基础 div 元素的自定义功能
      */}
      <Route path="/" element={<BaseComponentPage />} />

      {/*
        按钮组件路由
        提供按钮特定的属性设置
      */}
      <Route path="/button" element={<ButtonPage />} />

      {/*
        卡片组件路由
        展示卡片布局的自定义
      */}
      <Route path="/card" element={<CardPage />} />

      {/*
        输入框组件路由
        用于自定义输入框样式
      */}
      <Route path="/input" element={<InputPage />} />

      {/*
        富文本编辑器路由
        提供完整的富文本编辑功能
      */}
      <Route path="/editor" element={<EditorPage />} />

      {/*
        重定向规则
        未知路由重定向到首页
      */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default Home;
