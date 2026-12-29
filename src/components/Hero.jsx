import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { usePortfolioData } from "../context/PortfolioContext";
import { blogService } from "../utils/api";
import { readingTime } from "../utils/blog";
import { useGoToSection } from "../utils/useGoToSection";
import HeroScene from "./HeroScene";
import Icon from "./Icon";

const Hero = () => {
  const hero = usePortfolioData()?.hero;
  const goToSection = useGoToSection();
  const [latest, setLatest] = useState(null);
  const [no3d, setNo3d] = useState(false);
  const showCard = useCallback(() => setNo3d(true), []);

  useEffect(() => {
    blogService
      .getAll({ status: "published", limit: 1 })
      .then((res) => setLatest(res.data?.data?.blogs?.[0] || null))
      .catch((err) => console.error("Failed to load the latest article:", err));
  }, []);

  return (
    <section className="wrap pt-28 pb-12 lg:pt-32 lg:pb-16 grid lg:grid-cols-12 gap-x-8 gap-y-6">
      <div className="lg:col-span-7 lg:self-center">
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
          <Link to={latest ? `/blogs/${latest.slug}` : "/blogs"} className="link justify-center">
            Read the latest article
          </Link>
          {hero?.resumeUrl && (
            <a href={hero.resumeUrl} target="_blank" rel="noopener noreferrer" className="link justify-center">
              Résumé
            </a>
          )}
        </div>
      </div>

      {/* Without 3D, the latest article takes its place */}
      <div className={`lg:col-span-5 ${no3d ? "lg:self-end" : ""}`}>
        {!no3d && <HeroScene onFail={showCard} />}
        {no3d && latest && (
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
        )}
      </div>
    </section>
  );
};

export default Hero;
