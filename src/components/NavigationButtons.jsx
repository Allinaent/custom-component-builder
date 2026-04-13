import { useNavigate, useLocation } from 'react-router-dom';

const NavigationButtons = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const routes = ['/', '/button', '/text-editor'];
  const currentIndex = routes.indexOf(location.pathname);

  const handleBack = () => {
    if (currentIndex > 0) {
      navigate(routes[currentIndex - 1]);
    }
  };

  const handleNext = () => {
    if (currentIndex < routes.length - 1) {
      navigate(routes[currentIndex + 1]);
    }
  };

  const handleSkip = (targetPath) => {
    navigate(targetPath);
  };

  return (
    <div className="navigation-buttons">
      <button
        type="button"
        onClick={handleBack}
        disabled={currentIndex === 0}
        className="nav-btn back-btn"
        aria-label="Go to previous component"
      >
        ← Back
      </button>
      
      <div className="skip-buttons">
        <button
          type="button"
          onClick={() => handleSkip('/')}
          className={`skip-btn ${location.pathname === '/' ? 'active' : ''}`}
          aria-label="Go to Card component"
        >
          Card
        </button>
        <button
          type="button"
          onClick={() => handleSkip('/button')}
          className={`skip-btn ${location.pathname === '/button' ? 'active' : ''}`}
          aria-label="Go to Button component"
        >
          Button
        </button>
        <button
          type="button"
          onClick={() => handleSkip('/text-editor')}
          className={`skip-btn ${location.pathname === '/text-editor' ? 'active' : ''}`}
          aria-label="Go to Text Editor component"
        >
          Text Editor
        </button>
      </div>

      <button
        type="button"
        onClick={handleNext}
        disabled={currentIndex === routes.length - 1}
        className="nav-btn next-btn"
        aria-label="Go to next component"
      >
        Next →
      </button>
    </div>
  );
};

export default NavigationButtons;
