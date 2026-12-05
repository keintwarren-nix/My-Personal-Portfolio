import { PortfolioProvider } from './core/PortfolioContext';
import { ZoomExperience } from './components/ZoomExperience';

export default function App() {
  return (
    <PortfolioProvider>
      <ZoomExperience />
    </PortfolioProvider>
  );
}
