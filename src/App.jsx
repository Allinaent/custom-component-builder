import { BrowserRouter } from 'react-router-dom';
import { ComponentProvider } from './context/ComponentContext';
import AppRoutes from './pages/Home';
import './styles/global.css';
import './styles/animations.css';

function App() {
  return (
    <BrowserRouter>
      <ComponentProvider>
        <AppRoutes />
      </ComponentProvider>
    </BrowserRouter>
  );
}

export default App;
