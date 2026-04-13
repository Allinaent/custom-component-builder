/**
 * BuilderContext - 全局状态管理
 * 
 * 这个 Context 用于管理整个 Component Builder 的状态，
 * 包括所有组件的自定义属性设置。
 * 通过 React Context API 实现跨组件的状态共享。
 */

import React, { createContext, useContext, useState, useCallback } from 'react';

// 创建 Context
const BuilderContext = createContext();

// 默认状态配置
const defaultState = {
  // 布局属性
  layout: {
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    paddingTop: 20,
    paddingBottom: 20,
    paddingLeft: 20,
    paddingRight: 20,
    width: 'auto',
    height: 'auto',
    display: 'block',
  },
  // 样式属性
  style: {
    backgroundColor: '#ffffff',
    textColor: '#333333',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#dddddd',
    borderStyle: 'solid',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  },
  // 图片属性
  image: {
    src: '',
    alt: '',
    width: '100%',
    height: 'auto',
    objectFit: 'cover',
    borderRadius: 8,
  },
  // 文本属性
  text: {
    content: '示例文本',
    fontFamily: 'Roboto, sans-serif',
    fontSize: 16,
    fontWeight: 'normal',
    lineHeight: 1.6,
    textAlign: 'left',
    letterSpacing: 0,
    textTransform: 'none',
  },
  // 动画属性
  animation: {
    type: 'none',
    duration: 0.5,
    delay: 0,
    iterationCount: 1,
  },
  // 按钮特定属性
  button: {
    text: '点击我',
    backgroundColor: '#3b71ca',
    textColor: '#ffffff',
    fontSize: 16,
    paddingX: 24,
    paddingY: 12,
    borderRadius: 8,
    borderWidth: 0,
    borderColor: 'transparent',
  },
};

// Context Provider 组件
export function BuilderProvider({ children }) {
  // 使用 useState 管理状态
  const [state, setState] = useState(defaultState);
  
  // 当前选中的组件类型
  const [activeComponent, setActiveComponent] = useState('div');
  
  // 当前路由索引
  const [currentRouteIndex, setCurrentRouteIndex] = useState(0);

  /**
   * 更新布局属性
   * @param {string} key - 属性名
   * @param {any} value - 属性值
   */
  const updateLayout = useCallback((key, value) => {
    setState(prev => ({
      ...prev,
      layout: { ...prev.layout, [key]: value }
    }));
  }, []);

  /**
   * 更新样式属性
   * @param {string} key - 属性名
   * @param {any} value - 属性值
   */
  const updateStyle = useCallback((key, value) => {
    setState(prev => ({
      ...prev,
      style: { ...prev.style, [key]: value }
    }));
  }, []);

  /**
   * 更新图片属性
   * @param {string} key - 属性名
   * @param {any} value - 属性值
   */
  const updateImage = useCallback((key, value) => {
    setState(prev => ({
      ...prev,
      image: { ...prev.image, [key]: value }
    }));
  }, []);

  /**
   * 更新文本属性
   * @param {string} key - 属性名
   * @param {any} value - 属性值
   */
  const updateText = useCallback((key, value) => {
    setState(prev => ({
      ...prev,
      text: { ...prev.text, [key]: value }
    }));
  }, []);

  /**
   * 更新动画属性
   * @param {string} key - 属性名
   * @param {any} value - 属性值
   */
  const updateAnimation = useCallback((key, value) => {
    setState(prev => ({
      ...prev,
      animation: { ...prev.animation, [key]: value }
    }));
  }, []);

  /**
   * 更新按钮属性
   * @param {string} key - 属性名
   * @param {any} value - 属性值
   */
  const updateButton = useCallback((key, value) => {
    setState(prev => ({
      ...prev,
      button: { ...prev.button, [key]: value }
    }));
  }, []);

  /**
   * 重置所有状态到默认值
   */
  const resetState = useCallback(() => {
    setState(defaultState);
  }, []);

  /**
   * 上传图片
   * @param {File} file - 图片文件
   */
  const uploadImage = useCallback((file) => {
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        updateImage('src', e.target.result);
      };
      reader.readAsDataURL(file);
    }
  }, [updateImage]);

  /**
   * 移除图片
   */
  const removeImage = useCallback(() => {
    updateImage('src', '');
    updateImage('alt', '');
  }, [updateImage]);

  // 提供给子组件的值
  const value = {
    state,
    activeComponent,
    setActiveComponent,
    currentRouteIndex,
    setCurrentRouteIndex,
    updateLayout,
    updateStyle,
    updateImage,
    updateText,
    updateAnimation,
    updateButton,
    resetState,
    uploadImage,
    removeImage,
  };

  return (
    <BuilderContext.Provider value={value}>
      {children}
    </BuilderContext.Provider>
  );
}

// 自定义 Hook 用于访问 Context
export function useBuilder() {
  const context = useContext(BuilderContext);
  if (!context) {
    throw new Error('useBuilder must be used within a BuilderProvider');
  }
  return context;
}

export default BuilderContext;
