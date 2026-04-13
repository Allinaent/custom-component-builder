/**
 * NavigationButtons 组件 - 导航按钮组
 *
 * 提供 Back、Skip、Next 按钮，用于在不同组件页面之间导航。
 * 与 React Router 集成，实现无缝页面切换。
 */

import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight, FaForward } from 'react-icons/fa';
import { useBuilder } from '../context/BuilderContext';

// 路由配置 - 定义所有可用的组件页面
export const routes = [
  { path: '/', label: '基础组件', component: 'base' },
  { path: '/button', label: '按钮组件', component: 'button' },
  { path: '/card', label: '卡片组件', component: 'card' },
  { path: '/input', label: '输入框组件', component: 'input' },
  { path: '/editor', label: '富文本编辑器', component: 'editor' },
];

function NavigationButtons() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setActiveComponent, setCurrentRouteIndex } = useBuilder();

  // 获取当前路由索引
  const currentIndex = routes.findIndex(route => route.path === location.pathname);

  // 是否可以返回
  const canGoBack = currentIndex > 0;

  // 是否可以前进
  const canGoNext = currentIndex < routes.length - 1;

  /**
   * 处理返回按钮点击
   */
  const handleBack = () => {
    if (canGoBack) {
      const prevRoute = routes[currentIndex - 1];
      navigate(prevRoute.path);
      setActiveComponent(prevRoute.component);
      setCurrentRouteIndex(currentIndex - 1);
    }
  };

  /**
   * 处理跳过按钮点击
   * 跳过当前页面，进入下一页
   */
  const handleSkip = () => {
    if (canGoNext) {
      const nextRoute = routes[currentIndex + 1];
      navigate(nextRoute.path);
      setActiveComponent(nextRoute.component);
      setCurrentRouteIndex(currentIndex + 1);
    }
  };

  /**
   * 处理下一步按钮点击
   */
  const handleNext = () => {
    if (canGoNext) {
      const nextRoute = routes[currentIndex + 1];
      navigate(nextRoute.path);
      setActiveComponent(nextRoute.component);
      setCurrentRouteIndex(currentIndex + 1);
    }
  };

  /**
   * 直接跳转到指定路由
   * @param {number} index - 路由索引
   */
  const goToRoute = (index) => {
    const route = routes[index];
    navigate(route.path);
    setActiveComponent(route.component);
    setCurrentRouteIndex(index);
  };

  return (
    <div className="navigation-buttons">
      {/* 返回按钮 */}
      <button
        className="nav-button nav-button-back"
        onClick={handleBack}
        disabled={!canGoBack}
        aria-label="返回上一页"
      >
        <FaArrowLeft />
        返回 (Back)
      </button>

      {/* 步骤指示器 */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          padding: '0 20px',
        }}
      >
        {routes.map((route, index) => (
          <button
            key={route.path}
            onClick={() => goToRoute(index)}
            style={{
              width: '32px',
              height: '32px',
              borderRadius: '50%',
              border: '2px solid ' + (index === currentIndex ? '#3b71ca' : '#ddd'),
              backgroundColor: index === currentIndex ? '#3b71ca' : 'white',
              color: index === currentIndex ? 'white' : '#666',
              cursor: 'pointer',
              fontSize: '0.85rem',
              fontWeight: index === currentIndex ? '600' : '400',
              transition: 'all 0.3s ease',
            }}
            title={route.label}
            aria-label={`跳转到 ${route.label}`}
            aria-current={index === currentIndex ? 'step' : undefined}
          >
            {index + 1}
          </button>
        ))}
      </div>

      {/* 跳过和下一步按钮组 */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <button
          className="nav-button nav-button-skip"
          onClick={handleSkip}
          disabled={!canGoNext}
          aria-label="跳过当前页面"
        >
          <FaForward />
          跳过 (Skip)
        </button>

        <button
          className="nav-button nav-button-next"
          onClick={handleNext}
          disabled={!canGoNext}
          aria-label="进入下一页"
        >
          下一步 (Next)
          <FaArrowRight />
        </button>
      </div>
    </div>
  );
}

export default NavigationButtons;
