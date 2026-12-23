import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { navLinks } from "../constants";
import { useTheme } from "../context/ThemeContext";
import { useHasExperience } from "../context/PortfolioContext";

const Navbar = () => {
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();
  const hasExperience = useHasExperience();
  const visibleLinks = navLinks.filter((link) => link.id !== "experience" || hasExperience);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleSectionClick = (link) => {
    setActive(link.title);
    setToggle(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
      }, 120);
    } else {
      document.getElementById(link.id)?.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      className={`glass w-full flex items-center py-4 fixed top-0 z-50 transition-all duration-300 px-6 sm:px-16 border-b ${
        scrolled ? "shadow-modal border-primary/10" : "border-transparent"
      }`}
    >
      <div className="w-full flex items-center justify-between max-w-7xl mx-auto">
        <Link
          to="/"
          className="flex items-center gap-2 group"
          onClick={() => {
            setActive("");
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
        >
          <div className="text-primary font-heading font-bold text-2xl tracking-tighter">
            ANMOL<span className="text-text-primary/40 group-hover:text-primary transition-colors">.</span>
          </div>
        </Link>

        <div className="flex items-center gap-5 sm:gap-7">
          <ul className="list-none hidden md:flex flex-row gap-8">
            {visibleLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleSectionClick(link)}
                  className={`${
                    active === link.title && location.pathname === "/"
                      ? "text-primary"
                      : "text-text-secondary"
                  } hover:text-primary text-xs font-mono font-bold cursor-pointer transition-colors uppercase tracking-[0.2em]`}
                >
                  {link.title}
                </button>
              </li>
            ))}
            <li>
              <Link
                to="/blogs"
                onClick={() => setActive("Blogs")}
                className={`${
                  location.pathname.startsWith("/blogs")
                    ? "text-primary"
                    : "text-text-secondary"
                } hover:text-primary text-xs font-mono font-bold cursor-pointer transition-colors uppercase tracking-[0.2em]`}
              >
                Blogs
              </Link>
            </li>
          </ul>

          {/* Command Palette Trigger */}
          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-surface-card hover:bg-surface-floating border border-primary/10 text-text-secondary hover:text-primary text-xs font-mono transition-colors"
            aria-label="Open command palette"
          >
            <span>Jump</span>
            <span>⌘K</span>
          </button>

          {/* Theme Toggle Button */}
          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-full bg-surface-card/60 hover:bg-surface-card transition-colors flex items-center justify-center"
            aria-label="Toggle Theme"
          >
            {theme === "light" ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 9H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
            )}
          </button>

          <div className="md:hidden flex items-center">
            <button
              type="button"
              onClick={() => setToggle(!toggle)}
              className="p-2 -mr-2 text-text-primary"
              aria-label={toggle ? "Close menu" : "Open menu"}
              aria-expanded={toggle}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={toggle ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16"} />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <div
          className={`${
            !toggle ? "hidden" : "flex"
          } p-8 bg-surface-base border border-primary/10 fixed top-20 right-6 left-6 z-40 rounded-xl shadow-modal md:hidden transition-all`}
        >
          <ul className="list-none flex flex-col items-center gap-5 w-full">
            {visibleLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => handleSectionClick(link)}
                  className={`${
                    active === link.title ? "text-primary" : "text-text-secondary"
                  } text-base font-mono font-bold uppercase tracking-[0.2em]`}
                >
                  {link.title}
                </button>
              </li>
            ))}
            <li>
              <Link
                to="/blogs"
                onClick={() => {
                  setActive("Blogs");
                  setToggle(false);
                }}
                className="text-text-secondary hover:text-primary text-base font-mono font-bold uppercase tracking-[0.2em]"
              >
                Blogs
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
