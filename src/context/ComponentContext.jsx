import { createContext, useContext, useState, useCallback } from 'react';

const ComponentContext = createContext();

const defaultStyles = {
  layout: {
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    paddingRight: 0,
    width: 'auto',
    height: 'auto',
  },
  style: {
    backgroundColor: '#ffffff',
    textColor: '#333333',
    borderRadius: 0,
    borderWidth: 0,
    borderColor: '#cccccc',
    borderStyle: 'solid',
    boxShadow: 'none',
    opacity: 1,
  },
  image: {
    src: null,
    alt: '',
    objectFit: 'cover',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat',
  },
  text: {
    fontFamily: 'Arial, sans-serif',
    fontSize: 16,
    fontWeight: 'normal',
    fontStyle: 'normal',
    textAlign: 'left',
    lineHeight: 1.5,
    letterSpacing: 0,
    textDecoration: 'none',
    textTransform: 'none',
  },
  animation: {
    animationType: 'none',
    animationDuration: 1,
    animationDelay: 0,
    animationIteration: 1,
    animationTiming: 'ease',
  },
  button: {
    text: 'Button',
    backgroundColor: '#007bff',
    textColor: '#ffffff',
    size: 'medium',
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    paddingTop: 10,
    paddingBottom: 10,
    paddingLeft: 20,
    paddingRight: 20,
    borderRadius: 4,
    borderWidth: 0,
    borderColor: 'transparent',
    borderStyle: 'solid',
    isDisabled: false,
    isFullWidth: false,
  },
};

const componentsList = [
  { id: 'div', name: 'Div Container', icon: 'FaSquare' },
  { id: 'button', name: 'Button', icon: 'FaHandPointer' },
  { id: 'text', name: 'Text Editor', icon: 'FaFont' },
  { id: 'card', name: 'Card', icon: 'FaIdCard' },
  { id: 'image', name: 'Image', icon: 'FaImage' },
  { id: 'input', name: 'Input Field', icon: 'FaKeyboard' },
];

export function ComponentProvider({ children }) {
  const [currentComponent, setCurrentComponent] = useState('div');
  const [styles, setStyles] = useState(defaultStyles);
  const [components, setComponents] = useState([]);

  const updateStyles = useCallback((category, property, value) => {
    setStyles(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        [property]: value,
      },
    }));
  }, []);

  const updateCategoryStyles = useCallback((category, newStyles) => {
    setStyles(prev => ({
      ...prev,
      [category]: {
        ...prev[category],
        ...newStyles,
      },
    }));
  }, []);

  const resetStyles = useCallback((category) => {
    if (category) {
      setStyles(prev => ({
        ...prev,
        [category]: defaultStyles[category],
      }));
    } else {
      setStyles(defaultStyles);
    }
  }, []);

  const getGeneratedStyles = useCallback(() => {
    const { layout, style, text, animation } = styles;
    return {
      marginTop: `${layout.marginTop}px`,
      marginBottom: `${layout.marginBottom}px`,
      marginLeft: `${layout.marginLeft}px`,
      marginRight: `${layout.marginRight}px`,
      paddingTop: `${layout.paddingTop}px`,
      paddingBottom: `${layout.paddingBottom}px`,
      paddingLeft: `${layout.paddingLeft}px`,
      paddingRight: `${layout.paddingRight}px`,
      width: layout.width === 'auto' ? 'auto' : `${layout.width}px`,
      height: layout.height === 'auto' ? 'auto' : `${layout.height}px`,
      backgroundColor: style.backgroundColor,
      color: style.textColor,
      borderRadius: `${style.borderRadius}px`,
      borderWidth: `${style.borderWidth}px`,
      borderColor: style.borderColor,
      borderStyle: style.borderStyle,
      boxShadow: style.boxShadow,
      opacity: style.opacity,
      fontFamily: text.fontFamily,
      fontSize: `${text.fontSize}px`,
      fontWeight: text.fontWeight,
      fontStyle: text.fontStyle,
      textAlign: text.textAlign,
      lineHeight: text.lineHeight,
      letterSpacing: `${text.letterSpacing}px`,
      textDecoration: text.textDecoration,
      textTransform: text.textTransform,
      animation: animation.animationType !== 'none' 
        ? `${animation.animationType} ${animation.animationDuration}s ${animation.animationTiming} ${animation.animationDelay}s ${animation.animationIteration === 'infinite' ? 'infinite' : animation.animationIteration}`
        : 'none',
    };
  }, [styles]);

  const getButtonStyles = useCallback(() => {
    const { button } = styles;
    const sizeMap = {
      small: { padding: '6px 12px', fontSize: '12px' },
      medium: { padding: '10px 20px', fontSize: '14px' },
      large: { padding: '14px 28px', fontSize: '16px' },
    };
    const selectedSize = sizeMap[button.size] || sizeMap.medium;
    
    return {
      backgroundColor: button.backgroundColor,
      color: button.textColor,
      marginTop: `${button.marginTop}px`,
      marginBottom: `${button.marginBottom}px`,
      marginLeft: `${button.marginLeft}px`,
      marginRight: `${button.marginRight}px`,
      padding: `${button.paddingTop}px ${button.paddingRight}px ${button.paddingBottom}px ${button.paddingLeft}px`,
      borderRadius: `${button.borderRadius}px`,
      borderWidth: `${button.borderWidth}px`,
      borderColor: button.borderColor,
      borderStyle: button.borderStyle,
      fontSize: selectedSize.fontSize,
      width: button.isFullWidth ? '100%' : 'auto',
      cursor: button.isDisabled ? 'not-allowed' : 'pointer',
      opacity: button.isDisabled ? 0.6 : 1,
    };
  }, [styles]);

  const addComponent = useCallback((component) => {
    setComponents(prev => [...prev, { ...component, id: Date.now() }]);
  }, []);

  const removeComponent = useCallback((id) => {
    setComponents(prev => prev.filter(c => c.id !== id));
  }, []);

  const value = {
    currentComponent,
    setCurrentComponent,
    styles,
    updateStyles,
    updateCategoryStyles,
    resetStyles,
    getGeneratedStyles,
    getButtonStyles,
    componentsList,
    components,
    addComponent,
    removeComponent,
    defaultStyles,
  };

  return (
    <ComponentContext.Provider value={value}>
      {children}
    </ComponentContext.Provider>
  );
}

export function useComponent() {
  const context = useContext(ComponentContext);
  if (!context) {
    throw new Error('useComponent must be used within a ComponentProvider');
  }
  return context;
}

export default ComponentContext;
