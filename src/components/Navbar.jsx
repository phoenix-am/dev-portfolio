import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { navLinks } from "../constants";
import { useTheme } from "../context/ThemeContext";
import { useHasExperience } from "../context/PortfolioContext";
import { useGoToSection } from "../utils/useGoToSection";
import Icon from "./Icon";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { pathname } = useLocation();
  const goToSection = useGoToSection();
  const hasExperience = useHasExperience();
  const links = navLinks.filter((link) => link.id !== "experience" || hasExperience);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const renderLink = (link, className) => {
    const active = link.path && pathname.startsWith(link.path);
    const classes = `${className} ${active ? "text-primary" : "text-text-secondary"} hover:text-primary transition-colors`;
    return link.path ? (
      <Link to={link.path} className={classes} aria-current={active ? "page" : undefined}>
        {link.title}
      </Link>
    ) : (
      <button
        type="button"
        className={classes}
        onClick={() => {
          setOpen(false);
          goToSection(link.id);
        }}
      >
        {link.title}
      </button>
    );
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-surface-base border-b border-line">
      <nav className="wrap flex h-16 items-center justify-between" aria-label="Main">
        <Link
          to="/"
          className="flex items-center min-h-[44px] font-heading font-bold text-xl tracking-tight"
          onClick={() => window.scrollTo({ top: 0 })}
        >
          Anmol Mehta
        </Link>

        <div className="flex items-center gap-1">
          <ul className="hidden md:flex items-center gap-7 mr-4">
            {links.map((link) => (
              <li key={link.title}>{renderLink(link, "min-h-[44px] inline-flex items-center text-[15px]")}</li>
            ))}
          </ul>

          <button
            type="button"
            onClick={() => window.dispatchEvent(new Event("open-command-palette"))}
            className="hidden md:inline-flex items-center justify-center w-11 h-11 text-text-secondary hover:text-primary"
            aria-label="Search or jump to (Ctrl K)"
            title="Search or jump to (Ctrl K)"
          >
            <Icon name="search" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex items-center justify-center w-11 h-11 text-text-secondary hover:text-primary"
            aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
          >
            <Icon name={theme === "light" ? "moon" : "sun"} />
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="md:hidden min-h-[44px] pl-3 font-medium"
            aria-expanded={open}
            aria-controls="mobile-menu"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="md:hidden wrap pb-6 border-t border-line bg-surface-base">
          {links.map((link) => (
            <li key={link.title} className="border-b border-line">
              {renderLink(link, "block w-full py-4 text-left font-heading font-bold text-3xl tracking-tight")}
            </li>
          ))}
        </ul>
      )}
    </header>
  );
};

export default Navbar;
