import { PortfolioProvider } from './core/PortfolioContext';
import {
  About,
  Certifications,
  ContactForm,
  Education,
  Footer,
  GithubRepos,
  Hero,
  Navbar,
  ProjectGallery,
  Skills,
} from './components';

export default function App() {
  return (
    <PortfolioProvider>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <Navbar />

      <main id="main-content" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <ProjectGallery />
        <GithubRepos />
        <Education />
        <Certifications />
        <ContactForm />
      </main>

      <Footer />
    </PortfolioProvider>
  );
}
