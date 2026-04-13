import { Routes, Route } from 'react-router-dom';
import useComponentState from '../hooks/useComponentState';
import Sidebar from '../components/Sidebar';
import CardComponent from '../components/CardComponent';
import ButtonComponent from '../components/ButtonComponent';
import TextEditorComponent from '../components/TextEditorComponent';
import NavigationButtons from '../components/NavigationButtons';

const Home = () => {
  const {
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
  } = useComponentState();

  const state = {
    layout,
    style,
    image,
    text,
    button,
    animation,
    textEditor,
    resetAll,
    updateButton,
  };

  const handlers = {
    updateLayout,
    updateStyle,
    updateImage,
    updateText,
    updateButton,
    updateAnimation,
    updateTextEditor,
  };

  return (
    <div className="app-container">
      <Sidebar state={state} handlers={handlers} />
      
      <main className="main-content" role="main">
        <header className="page-header">
          <h1>Component Builder Tool</h1>
          <p className="header-subtitle">
            Build and customize your components in real-time
          </p>
        </header>

        <div className="display-container">
          <Routes>
            <Route 
              path="/" 
              element={<CardComponent state={state} handlers={handlers} />} 
            />
            <Route 
              path="/button" 
              element={<ButtonComponent state={state} handlers={handlers} />} 
            />
            <Route 
              path="/text-editor" 
              element={<TextEditorComponent state={state} handlers={handlers} />} 
            />
          </Routes>
        </div>

        <NavigationButtons />

        <footer className="info-footer">
          <h4>📋 Architecture Overview:</h4>
          <div className="info-grid">
            <div className="info-card">
              <h5>🔄 State Management</h5>
              <p>Custom <code>useComponentState</code> hook manages all component properties (layout, style, text, animation, etc.) through unified update functions.</p>
            </div>
            <div className="info-card">
              <h5>🔀 Routing Logic</h5>
              <p>React Router v6 handles navigation with <code>Routes</code> defined here in Home.jsx. Sidebar navigation uses <code>NavLink</code> for active states.</p>
            </div>
            <div className="info-card">
              <h5>⚡ Real-time Updates</h5>
              <p>All sidebar controls trigger immediate state updates, passed as props to display components for instant visual feedback.</p>
            </div>
            <div className="info-card">
              <h5>🧩 Component Structure</h5>
              <p>Sidebar → Display Area communication flows via props lifting. State lives at Home level, shared across all routes.</p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Home;
