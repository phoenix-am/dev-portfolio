import { Link } from "react-router-dom";
import { usePortfolioData } from "../context/PortfolioContext";
import { useGoToSection } from "../utils/useGoToSection";

// Skips empty links and defaults such as https://linkedin.com, which don't lead to a profile
const isProfileLink = (url) => {
  try {
    return new URL(url).pathname.length > 1;
  } catch {
    return false;
  }
};

const Footer = () => {
  const socials = usePortfolioData()?.socials;
  const goToSection = useGoToSection();
  const socialLinks = [
    { name: "GitHub", path: socials?.github },
    { name: "LinkedIn", path: socials?.linkedin },
    { name: "Twitter", path: socials?.twitter },
    { name: "Dribbble", path: socials?.dribbble },
  ].filter((s) => isProfileLink(s.path));
  const linkClass = "inline-flex items-center min-h-[44px] text-[15px] text-text-secondary hover:text-primary transition-colors";

  return (
    <footer className="bg-surface-base border-t border-line">
      <div className="wrap py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <p className="font-heading font-bold text-lg tracking-tight">Anmol Mehta</p>
        <ul className="flex flex-wrap gap-x-6">
          <li><button type="button" className={linkClass} onClick={() => goToSection("work")}>Work</button></li>
          <li><Link to="/blogs" className={linkClass}>Writing</Link></li>
          <li><button type="button" className={linkClass} onClick={() => goToSection("about")}>About</button></li>
          <li><button type="button" className={linkClass} onClick={() => goToSection("contact")}>Contact</button></li>
          {socialLinks.map((social) => (
            <li key={social.name}>
              <a href={social.path} target="_blank" rel="noopener noreferrer" className={linkClass}>
                {social.name}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <div className="wrap pb-6 flex flex-wrap items-center gap-x-6 text-[15px] text-text-secondary">
        <p>Ahmedabad, Gujarat, India</p>
        <Link to="/contact" className={linkClass}>Business details</Link>
        <Link to="/privacy" className={linkClass}>Privacy</Link>
        <Link to="/terms" className={linkClass}>Terms</Link>
      </div>
    </footer>
  );
};

export default Footer;
