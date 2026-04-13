import { Routes, Route, Navigate } from 'react-router-dom';
import { useComponent } from '../context/ComponentContext';
import Sidebar from '../components/Sidebar/Sidebar';
import DisplayArea from '../components/DisplayArea/DisplayArea';
import Navigation from '../components/Navigation/Navigation';
import './Home.css';

function Home() {
  const { currentComponent, setCurrentComponent } = useComponent();

  const handleComponentChange = (componentId) => {
    setCurrentComponent(componentId);
  };

  return (
    <div className="home-container">
      <Sidebar onComponentChange={handleComponentChange} />
      <div className="main-content">
        <DisplayArea />
        <Navigation />
      </div>
    </div>
  );
}

function DivPage() {
  return <Home />;
}

function ButtonPage() {
  return <Home />;
}

function TextPage() {
  return <Home />;
}

function CardPage() {
  return <Home />;
}

function ImagePage() {
  return <Home />;
}

function InputPage() {
  return <Home />;
}

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<DivPage />} />
      <Route path="/button" element={<ButtonPage />} />
      <Route path="/text" element={<TextPage />} />
      <Route path="/card" element={<CardPage />} />
      <Route path="/image" element={<ImagePage />} />
      <Route path="/input" element={<InputPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default AppRoutes;
