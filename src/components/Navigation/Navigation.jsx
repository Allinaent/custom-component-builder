import { useNavigate, useLocation } from 'react-router-dom';
import { useComponent } from '../../context/ComponentContext';
import { FaArrowLeft, FaArrowRight, FaForward } from 'react-icons/fa';
import './Navigation.css';

const componentRoutes = [
  { id: 'div', path: '/' },
  { id: 'button', path: '/button' },
  { id: 'text', path: '/text' },
  { id: 'card', path: '/card' },
  { id: 'image', path: '/image' },
  { id: 'input', path: '/input' },
];

function Navigation() {
  const navigate = useNavigate();
  const location = useLocation();
  const { setCurrentComponent } = useComponent();

  const currentIndex = componentRoutes.findIndex(
    route => route.path === location.pathname
  );

  const handleBack = () => {
    if (currentIndex > 0) {
      const prevRoute = componentRoutes[currentIndex - 1];
      navigate(prevRoute.path);
      setCurrentComponent(prevRoute.id);
    }
  };

  const handleNext = () => {
    if (currentIndex < componentRoutes.length - 1) {
      const nextRoute = componentRoutes[currentIndex + 1];
      navigate(nextRoute.path);
      setCurrentComponent(nextRoute.id);
    }
  };

  const handleSkip = () => {
    const randomIndex = Math.floor(Math.random() * componentRoutes.length);
    const randomRoute = componentRoutes[randomIndex];
    navigate(randomRoute.path);
    setCurrentComponent(randomRoute.id);
  };

  const isFirst = currentIndex === 0;
  const isLast = currentIndex === componentRoutes.length - 1;

  return (
    <nav className="navigation">
      <div className="nav-info">
        <span className="nav-progress">
          {currentIndex + 1} / {componentRoutes.length}
        </span>
        <span className="nav-current">
          {componentRoutes[currentIndex]?.id || 'Unknown'}
        </span>
      </div>

      <div className="nav-buttons">
        <button
          className="nav-btn back-btn"
          onClick={handleBack}
          disabled={isFirst}
        >
          <FaArrowLeft />
          <span>Back</span>
        </button>

        <button
          className="nav-btn skip-btn"
          onClick={handleSkip}
        >
          <FaForward />
          <span>Skip</span>
        </button>

        <button
          className="nav-btn next-btn"
          onClick={handleNext}
          disabled={isLast}
        >
          <span>Next</span>
          <FaArrowRight />
        </button>
      </div>
    </nav>
  );
}

export default Navigation;
