import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import {
  About,
  Contact,
  Experience,
  Feedbacks,
  Hero,
  Navbar,
  Tech,
  Works,
  BlogShowcase,
  Footer,
} from "./components";
import GitHubShowcase from "./components/GitHubShowcase";
import CommandPalette from "./components/CommandPalette";
import BlogList from "./pages/BlogList";
import BlogDetail from "./pages/BlogDetail";
import ProjectDetail from "./pages/ProjectDetail";
import { PortfolioProvider, useHasExperience, usePortfolioData } from "./context/PortfolioContext";

const LandingPage = () => {
  const hasExperience = useHasExperience();
  const hasTestimonials = usePortfolioData()?.testimonials?.length > 0;

  return (
  <>
    <Helmet>
      <title>Anmol Portfolio | The Technical Editor // Software Architect</title>
      <meta name="description" content="Explore the premium editorial portfolio of Anmol, a software architect specializing in structured sophistication and high-end digital experiences." />
      <meta property="og:title" content="Anmol Portfolio | Technical Editor" />
      <meta property="og:description" content="Premium developer portfolio and technical publication." />
      <meta property="og:type" content="website" />
    </Helmet>
    
    <div className='relative'>
      <Hero />
    </div>
    
    <div className="bg-surface-base">
      <About />
    </div>

    {hasExperience && (
      <div className="bg-surface-section">
        <Experience />
      </div>
    )}
    
    <div className="bg-surface-base">
      <Tech />
    </div>

    <div className="bg-surface-section">
      <Works />
    </div>

    <div className="bg-surface-base">
      <GitHubShowcase />
    </div>

    <div className="bg-surface-section">
      <BlogShowcase />
    </div>

    {hasTestimonials && (
      <div className="bg-surface-base">
        <Feedbacks />
      </div>
    )}

    <div className='bg-surface-section relative z-0'>
      <Contact />
    </div>
  </>
  );
};

const NotFound = () => (
  <div className="min-h-[70vh] flex flex-col items-center justify-center gap-6 px-6 text-center pt-24">
    <span className="text-primary font-mono text-xs uppercase tracking-[0.3em]">404 // Route Not Found</span>
    <h1 className="text-5xl font-heading font-bold text-text-primary">Page Missing</h1>
    <p className="text-text-secondary max-w-md">
      The requested archive or deployment page does not exist.
    </p>
    <Link
      to="/"
      className="bg-primary text-white font-body font-bold py-3 px-8 rounded-sm hover:bg-primary-container transition-colors"
    >
      Return Home
    </Link>
  </div>
);

const App = () => {
  return (
    <PortfolioProvider>
      <BrowserRouter>
        <div className='relative z-0 bg-surface-base transition-colors duration-300'>
          <Navbar />
          <CommandPalette />
          <Routes>
            <Route path='/' element={<LandingPage />} />
            <Route path='/projects/:id' element={<ProjectDetail />} />
            <Route path='/blogs' element={<BlogList />} />
            <Route path='/blogs/:slug' element={<BlogDetail />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </PortfolioProvider>
  );
};

export default App;
