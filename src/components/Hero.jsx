import React from "react";
import { motion } from "framer-motion";
import { usePortfolioData } from "../context/PortfolioContext";

const Hero = () => {
  const portfolioData = usePortfolioData();
  const hero = portfolioData?.hero;

  const eyebrow = hero?.eyebrow || "Technical Editor // Software Architect";
  const headline = hero?.headline || "Structured Sophistication.";
  const subheadline =
    hero?.subheadline ||
    "Engineering digital experiences with clinical precision and editorial flair. I bridge the gap between complex logic and high-end aesthetics.";
  const statusLabel = hero?.statusLabel || "// CURRENT STATUS";
  const statusText = hero?.statusText || "Leading digital transformation at scale.";
  const resumeUrl = hero?.resumeUrl;

  const headlineParts = headline.split(" ");
  const firstWord = headlineParts[0];
  const restHeadline = headlineParts.slice(1).join(" ");

  return (
    <section className="relative w-full min-h-screen flex items-center overflow-hidden bg-editorial-gradient px-0 sm:px-0 pt-24 pb-20">
      {/* Architectural Grid & Ambient Glow */}
      <div className="absolute inset-0 bg-hero-grid pointer-events-none opacity-60" />
      <div className="absolute -bottom-32 -left-32 w-[32rem] h-[32rem] rounded-full bg-white/10 blur-3xl pointer-events-none" />
      <div className="absolute top-12 right-0 opacity-[0.07] pointer-events-none select-none">
        <h1 className="text-[14rem] sm:text-[20rem] font-heading font-bold text-white leading-none transform translate-x-1/4 -translate-y-1/4">
          DEV
        </h1>
      </div>

      <div className="max-w-7xl mx-auto w-full px-6 sm:px-16 z-10">
        <div className="grid grid-cols-12 gap-x-4 gap-y-10 lg:gap-x-10 items-end">
          <div className="col-span-12 lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: "easeOut" }}
            >
              <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/10 border border-white/15 backdrop-blur-md mb-8">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                <span className="text-white/90 font-mono text-xs uppercase tracking-[0.25em]">
                  {eyebrow}
                </span>
              </div>

              <h1 className="text-[2.5rem] sm:text-7xl lg:text-[5.25rem] font-heading font-bold text-white leading-[1.04] tracking-tight mb-8">
                {firstWord} {restHeadline && <br />}
                {restHeadline && <span className="text-white/85">{restHeadline}</span>}
              </h1>

              <p className="text-lg sm:text-2xl text-white/80 font-body max-w-2xl leading-relaxed mb-12">
                {subheadline}
              </p>

              <div className="flex flex-wrap gap-4 sm:gap-5 items-center">
                <a
                  href="#work"
                  className="bg-white text-[#0058be] font-heading font-bold text-sm uppercase tracking-[0.15em] py-4 px-9 rounded-sm shadow-lg hover:bg-surface-base hover:-translate-y-0.5 transition-all duration-200"
                >
                  View Work →
                </a>
                <a
                  href="#contact"
                  className="text-white font-heading font-bold text-sm uppercase tracking-[0.15em] py-4 px-9 rounded-sm border border-white/25 bg-white/5 hover:bg-white/15 transition-all duration-200"
                >
                  Initiate Contact
                </a>
                {resumeUrl && (
                  <a
                    href={resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white/85 hover:text-white font-mono text-xs uppercase tracking-[0.2em] px-3 py-2 underline underline-offset-8 transition-colors"
                  >
                    Resume ↗
                  </a>
                )}
              </div>
            </motion.div>
          </div>

          {/* Floating Status Card */}
          <div className="col-span-12 lg:col-span-4 flex lg:justify-end">
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ delay: 0.35, duration: 0.7 }}
              className="w-full max-w-sm p-7 rounded-xl bg-slate-950/45 backdrop-blur-xl border border-white/15 shadow-2xl"
            >
              <div className="flex items-center justify-between mb-3">
                <p className="text-xs font-mono text-sky-300 tracking-wider">{statusLabel}</p>
                <span className="text-xs font-mono uppercase tracking-widest text-emerald-300 bg-emerald-500/15 px-2.5 py-0.5 rounded-full">
                  Available
                </span>
              </div>
              <p className="text-lg font-heading font-bold text-white leading-snug mb-4">
                {statusText}
              </p>
              <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-white/80">
                <span>Press ⌘K to navigate</span>
                <a href="#about" className="text-white/90 hover:text-sky-300 transition-colors">
                  Explore ↓
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden sm:block">
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-px h-12 bg-gradient-to-b from-white to-transparent opacity-45"
        />
      </div>
    </section>
  );
};

export default Hero;
