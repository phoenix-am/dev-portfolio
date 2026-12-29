import { BrowserRouter, Routes, Route, Link, useLocation } from "react-router-dom";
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
import CommandPalette from "./components/CommandPalette";
import BlogList from "./pages/BlogList";
import BlogDetail from "./pages/BlogDetail";
import ProjectDetail from "./pages/ProjectDetail";
import { ContactPage, PrivacyPage, TermsPage } from "./pages/Business";
import { PortfolioProvider, useHasExperience, usePortfolioData } from "./context/PortfolioContext";
import { SITE_URL } from "./utils/site";

const LandingPage = () => {
  const hasExperience = useHasExperience();
  const hasTestimonials = usePortfolioData()?.testimonials?.length > 0;

  return (
    <>
      <Helmet>
        <title>Anmol Mehta | Full-stack engineer</title>
        <meta name="description" content="Anmol Mehta is a full-stack engineer working across React, React Native and Node. Projects, writing and contact." />
        <meta property="og:title" content="Anmol Mehta | Full-stack engineer" />
        <meta property="og:description" content="Projects and writing by Anmol Mehta, a full-stack engineer." />
        <meta property="og:type" content="website" />
      </Helmet>

      <Hero />
      <Works />
      <div className="border-t border-line"><About /></div>
      {hasExperience && <div className="border-t border-line"><Experience /></div>}
      <div className="border-t border-line"><Tech /></div>
      <div className="border-t border-line"><BlogShowcase /></div>
      {hasTestimonials && <div className="border-t border-line"><Feedbacks /></div>}
      <div className="bg-band"><Contact /></div>
    </>
  );
};

/** The same page also opens on other addresses, so this tells search engines which one counts. */
const Canonical = () => {
  const { pathname } = useLocation();
  return (
    <Helmet>
      <link rel="canonical" href={`${SITE_URL}${pathname.replace(/(.)\/+$/, "$1")}`} />
    </Helmet>
  );
};

const NotFound = () => (
  <div className="wrap min-h-[70vh] pt-36">
    <Helmet>
      <title>Page not found | Anmol Mehta</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <h1 className="text-5xl leading-tight">This page isn&apos;t here.</h1>
    <p className="mt-4 text-lg text-text-secondary">The address may be wrong, or the page has moved.</p>
    <Link to="/" className="link mt-4">Go to the homepage</Link>
  </div>
);

const App = () => {
  return (
    <PortfolioProvider>
      <BrowserRouter>
        <div className="bg-surface-base">
          <Canonical />
          <Navbar />
          <CommandPalette />
          <Routes>
            <Route path='/' element={<LandingPage />} />
            <Route path='/projects/:id' element={<ProjectDetail />} />
            <Route path='/blogs' element={<BlogList />} />
            <Route path='/blogs/:slug' element={<BlogDetail />} />
            <Route path='/contact' element={<ContactPage />} />
            <Route path='/privacy' element={<PrivacyPage />} />
            <Route path='/terms' element={<TermsPage />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    </PortfolioProvider>
  );
};

export default App;
