/**
 * App.jsx - 应用程序根组件
 *
 * 这是 React 应用的入口组件，负责：
 * 1. 提供全局状态管理 (BuilderProvider)
 * 2. 配置路由 (BrowserRouter)
 * 3. 引入全局样式
 */

import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { BuilderProvider } from './context/BuilderContext';
import Home from './pages/Home';
import './styles/global.css';

/**
 * App 组件
 *
 * 使用 BuilderProvider 包裹整个应用，使所有子组件都能访问构建器状态。
 * 使用 BrowserRouter 启用客户端路由功能。
 */
function App() {
  return (
    // BuilderProvider 提供全局状态管理
    <BuilderProvider>
      {/* BrowserRouter 启用 React Router 路由功能 */}
      <BrowserRouter>
        {/* Home 组件包含所有路由配置 */}
        <Home />
      </BrowserRouter>
    </BuilderProvider>
  );
}

export default App;
