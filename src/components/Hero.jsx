import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { usePortfolioData } from "../context/PortfolioContext";
import { blogService } from "../utils/api";
import { readingTime } from "../utils/blog";
import { useGoToSection } from "../utils/useGoToSection";
import Icon from "./Icon";

const Hero = () => {
  const hero = usePortfolioData()?.hero;
  const goToSection = useGoToSection();
  const [latest, setLatest] = useState(null);

  useEffect(() => {
    blogService
      .getAll({ status: "published", limit: 1 })
      .then((res) => setLatest(res.data?.data?.blogs?.[0] || null))
      .catch((err) => console.error("Failed to load the latest article:", err));
  }, []);

  return (
    <section className="wrap pt-28 pb-16 lg:pt-44 lg:pb-24 grid lg:grid-cols-12 gap-x-8 gap-y-12">
      <div className="lg:col-span-8">
        <h1 className="text-5xl sm:text-7xl xl:text-[92px] leading-[1.02] xl:leading-[1] tracking-[-0.032em]">
          {hero?.headline || "I build software, then write down why it works."}
        </h1>
        <p className="mt-8 max-w-[34rem] text-lg sm:text-xl leading-relaxed text-text-secondary">
          {hero?.subheadline ||
            "Full-stack engineer working across React, React Native and Node. I care about systems that stay easy to change."}
        </p>
        <div className="mt-10 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-x-7 gap-y-3">
          <button type="button" className="btn" onClick={() => goToSection("work")}>
            See the work
          </button>
          {latest && (
            <Link to={`/blogs/${latest.slug}`} className="link justify-center">
              Read the latest article
            </Link>
          )}
          {hero?.resumeUrl && (
            <a href={hero.resumeUrl} target="_blank" rel="noopener noreferrer" className="link justify-center">
              Résumé
            </a>
          )}
        </div>
      </div>

      {latest && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="lg:col-span-4 lg:self-end"
        >
          <Link
            to={`/blogs/${latest.slug}`}
            className="group block rounded-lg bg-accent text-accent-on p-6 sm:p-7"
          >
            <span className="text-sm">Latest article</span>
            <span className="mt-3 block font-heading font-bold text-2xl leading-[1.3] tracking-tight">
              {latest.title}
            </span>
            <span className="mt-6 flex items-center justify-between text-sm font-medium">
              {readingTime(latest)}
              <Icon name="arrow" className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        </motion.div>
      )}
    </section>
  );
};

export default Hero;
