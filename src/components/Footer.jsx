import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { styles } from '../styles';
import { usePortfolioData } from '../context/PortfolioContext';

// Skips empty links and defaults such as https://linkedin.com, which don't lead to a profile
const isProfileLink = (url) => {
  try {
    return new URL(url).pathname.length > 1;
  } catch {
    return false;
  }
};

const Footer = () => {
  const portfolioData = usePortfolioData();
  const socials = portfolioData?.socials;
  const socialLinks = [
    { name: "GitHub", path: socials?.github },
    { name: "LinkedIn", path: socials?.linkedin },
    { name: "Twitter", path: socials?.twitter },
    { name: "Dribbble", path: socials?.dribbble }
  ].filter((s) => isProfileLink(s.path));

  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-surface-section pt-24 pb-12 transition-colors duration-300 border-t border-primary/5">
      <div className="max-w-[1400px] mx-auto px-8 sm:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-x-8 mb-24">
          
          {/* Section 1: Brand Identity (Asymmetric Emphasis) */}
          <div className="lg:col-span-6 flex flex-col gap-10">
             <div className="flex flex-col gap-6">
                <span className="text-primary font-mono text-xs uppercase tracking-[0.2em] font-black">
                  VOL. {currentYear} // SYSTEM ARCHITECT
                </span>
                <Link to="/" className="inline-block group">
                    <h2 className="text-5xl sm:text-7xl font-heading font-black text-text-primary tracking-tighter transition-all group-hover:tracking-tight">
                        ANMOL<span className="text-primary">.</span>
                    </h2>
                </Link>
                <div className="flex flex-col gap-4">
                    <p className="text-text-secondary text-lg leading-relaxed max-w-md">
                        Building thoughtful digital experiences through structured sophistication and technical precision.
                    </p>
                    <Link 
                        to="/#contact" 
                        className="group flex items-center gap-4 mt-4"
                    >
                        <span className="text-text-primary font-heading italic text-2xl group-hover:text-primary transition-colors">
                            Let’s build something meaningful together
                        </span>
                        <span className="text-primary text-2xl group-hover:translate-x-2 transition-transform duration-300">→</span>
                    </Link>
                </div>
             </div>
          </div>

          {/* Spacer for Asymmetry - Only on Desktop */}
          <div className="hidden lg:block lg:col-span-1" />

          {/* Section 2: Editorial Navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-text-primary font-mono text-xs uppercase tracking-[0.2em] font-black mb-10">
                Index
            </h3>
            <ul className="flex flex-col gap-5">
               {[
                 { name: "Archive", path: "/blogs" },
                 { name: "Selected", path: "/#work" },
                 { name: "About", path: "/#about" },
                 { name: "Inquiry", path: "/#contact" }
               ].map((link) => (
                 <li key={link.name}>
                    <Link 
                        to={link.path}
                        className="text-text-primary hover:text-primary text-base font-bold transition-all duration-200"
                    >
                        {link.name}
                    </Link>
                 </li>
               ))}
            </ul>
          </div>

          {/* Section 3: Digital Presence */}
          <div className="lg:col-span-3">
            <h3 className="text-text-primary font-mono text-xs uppercase tracking-[0.2em] font-black mb-10">
                Presence
            </h3>
            <ul className="flex flex-col gap-5">
                {socialLinks.map((social) => (
                    <li key={social.name}>
                        <a 
                            href={social.path}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-secondary hover:text-primary text-base font-medium transition-all duration-200 flex items-center gap-3 group"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary/20 group-hover:bg-primary transition-colors" />
                            {social.name}
                        </a>
                    </li>
                ))}
            </ul>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-10 border-t border-primary/10 flex flex-col sm:flex-row justify-between items-center gap-6">
            <p className="text-text-secondary font-mono text-xs uppercase tracking-widest">
                © {currentYear} Anmol Mehta — Crafted with technical precision
            </p>
            <div className="flex items-center gap-8">
                <span className="text-text-secondary font-mono text-xs uppercase tracking-widest">
                    Built with React &amp; PostgreSQL
                </span>
                <button 
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="text-primary font-mono text-xs uppercase tracking-[0.2em] font-black hover:opacity-100 transition-opacity"
                >
                    Top ↑
                </button>
            </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
