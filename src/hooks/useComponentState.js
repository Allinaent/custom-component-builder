import { useState } from 'react';

export const useComponentState = () => {
  const [layout, setLayout] = useState({
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    paddingTop: 16,
    paddingBottom: 16,
    paddingLeft: 24,
    paddingRight: 24,
    height: 'auto',
    width: '100%',
  });

  const [style, setStyle] = useState({
    backgroundColor: '#ffffff',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderStyle: 'solid',
    boxShadow: true,
  });

  const [image, setImage] = useState({
    imageUrl: '',
    imageAlt: 'Component image',
    imageWidth: 100,
    imageHeight: 100,
    showImage: false,
  });

  const [text, setText] = useState({
    content: 'Custom Component Text',
    fontFamily: 'Arial, sans-serif',
    fontSize: 16,
    fontWeight: 400,
    color: '#333333',
    textAlign: 'left',
    lineHeight: 1.5,
    letterSpacing: 0,
  });

  const [button, setButton] = useState({
    text: 'Click Me',
    backgroundColor: '#2563eb',
    textColor: '#ffffff',
    size: 'md',
    marginTop: 0,
    marginBottom: 0,
    marginLeft: 0,
    marginRight: 0,
    paddingTop: 12,
    paddingBottom: 12,
    paddingLeft: 24,
    paddingRight: 24,
    borderRadius: 6,
    borderWidth: 0,
  });

  const [animation, setAnimation] = useState({
    type: 'none',
    duration: 300,
    delay: 0,
    iterationCount: 1,
  });

  const [textEditor, setTextEditor] = useState({
    content: 'Edit this rich text content...',
    bold: false,
    italic: false,
    underline: false,
    fontFamily: 'Arial, sans-serif',
    fontSize: 16,
    color: '#000000',
    backgroundColor: '#ffffff',
    icon: 'none',
    iconPosition: 'left',
  });

  const updateLayout = (key, value) => {
    setLayout(prev => ({ ...prev, [key]: value }));
  };

  const updateStyle = (key, value) => {
    setStyle(prev => ({ ...prev, [key]: value }));
  };

  const updateImage = (key, value) => {
    setImage(prev => ({ ...prev, [key]: value }));
  };

  const updateText = (key, value) => {
    setText(prev => ({ ...prev, [key]: value }));
  };

  const updateButton = (key, value) => {
    setButton(prev => ({ ...prev, [key]: value }));
  };

  const updateAnimation = (key, value) => {
    setAnimation(prev => ({ ...prev, [key]: value }));
  };

  const updateTextEditor = (key, value) => {
    setTextEditor(prev => ({ ...prev, [key]: value }));
  };

  const resetAll = () => {
    setLayout({
      marginTop: 0,
      marginBottom: 0,
      marginLeft: 0,
      marginRight: 0,
      paddingTop: 16,
      paddingBottom: 16,
      paddingLeft: 24,
      paddingRight: 24,
      height: 'auto',
      width: '100%',
    });
    setStyle({
      backgroundColor: '#ffffff',
      borderRadius: 8,
      borderWidth: 1,
      borderColor: '#e0e0e0',
      borderStyle: 'solid',
      boxShadow: true,
    });
    setImage({
      imageUrl: '',
      imageAlt: 'Component image',
      imageWidth: 100,
      imageHeight: 100,
      showImage: false,
    });
    setText({
      content: 'Custom Component Text',
      fontFamily: 'Arial, sans-serif',
      fontSize: 16,
      fontWeight: 400,
      color: '#333333',
      textAlign: 'left',
      lineHeight: 1.5,
      letterSpacing: 0,
    });
    setButton({
      text: 'Click Me',
      backgroundColor: '#2563eb',
      textColor: '#ffffff',
      size: 'md',
      marginTop: 0,
      marginBottom: 0,
      marginLeft: 0,
      marginRight: 0,
      paddingTop: 12,
      paddingBottom: 12,
      paddingLeft: 24,
      paddingRight: 24,
      borderRadius: 6,
      borderWidth: 0,
    });
    setAnimation({
      type: 'none',
      duration: 300,
      delay: 0,
      iterationCount: 1,
    });
    setTextEditor({
      content: 'Edit this rich text content...',
      bold: false,
      italic: false,
      underline: false,
      fontFamily: 'Arial, sans-serif',
      fontSize: 16,
      color: '#000000',
      backgroundColor: '#ffffff',
      icon: 'none',
      iconPosition: 'left',
    });
  };

  return {
    layout,
    style,
    image,
    text,
    button,
    animation,
    textEditor,
    updateLayout,
    updateStyle,
    updateImage,
    updateText,
    updateButton,
    updateAnimation,
    updateTextEditor,
    resetAll,
  };
};

export default useComponentState;
