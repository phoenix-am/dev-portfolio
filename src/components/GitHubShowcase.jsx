import React, { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { styles } from "../styles";
import { fadeIn, textVariant } from "../utils/motions";
import { githubService } from "../utils/api";

const LANGUAGE_COLORS = {
  TypeScript: "bg-sky-500",
  JavaScript: "bg-amber-400",
  Python: "bg-emerald-500",
  Go: "bg-cyan-500",
  Rust: "bg-orange-500",
  HTML: "bg-rose-500",
  CSS: "bg-indigo-500",
  Vue: "bg-teal-500",
};

const GitHubShowcase = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedLang, setSelectedLang] = useState("All");

  useEffect(() => {
    githubService
      .getShowcase()
      .then((res) => {
        setData(res.data?.data || null);
      })
      .catch((err) => {
        console.error("Failed to fetch GitHub showcase:", err);
      })
      .finally(() => setLoading(false));
  }, []);

  const repos = data?.repos || [];

  const languages = useMemo(() => {
    const langs = Array.from(new Set(repos.map((r) => r.language).filter(Boolean)));
    return ["All", ...langs.slice(0, 6)];
  }, [repos]);

  const visibleRepos = useMemo(() => {
    const filtered = selectedLang === "All" ? repos : repos.filter((r) => r.language === selectedLang);
    return filtered.slice(0, 9);
  }, [repos, selectedLang]);

  const totalStars = useMemo(
    () => repos.reduce((sum, r) => sum + (r.stargazers_count || 0), 0),
    [repos]
  );

  if (loading || !data?.configured || !data?.profile || !data?.showSection) {
    return null;
  }

  const { profile } = data;

  return (
    <div className="asymmetric-grid">
      <div className="col-span-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-14">
          <div>
            <motion.div variants={textVariant()}>
              <p className={styles.sectionSubText}>Open Source</p>
              <h2 className={styles.sectionHeadText}>GitHub Activity.</h2>
            </motion.div>
            <p className="mt-4 text-text-secondary text-lg max-w-2xl font-body">
              Live repositories synchronized directly from my GitHub profile.
            </p>
          </div>

          <a
            href={profile.html_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 px-6 py-3.5 rounded-sm bg-primary text-white font-mono text-xs uppercase tracking-[0.2em] font-bold hover:bg-primary-container transition-colors self-start lg:self-auto"
          >
            @{profile.login} on GitHub ↗
          </a>
        </div>

        {/* Profile Summary Card */}
        <motion.div
          variants={fadeIn("up", "tween", 0.1, 0.5)}
          className="p-8 sm:p-10 bg-surface-card border border-primary/10 rounded-md mb-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
        >
          <div className="flex items-center gap-6">
            <img
              src={profile.avatar_url}
              alt={profile.name}
              className="w-20 h-20 rounded-full object-cover border-2 border-primary/20"
            />
            <div>
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="text-2xl sm:text-3xl font-heading font-bold text-text-primary">
                  {profile.name}
                </h3>
                <span className="text-xs font-mono text-primary bg-primary/10 px-3 py-1 rounded-full font-bold">
                  @{profile.login}
                </span>
              </div>
              {profile.bio && (
                <p className="text-text-secondary text-sm sm:text-base mt-2 max-w-xl font-body">
                  {profile.bio}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10 w-full md:w-auto border-t md:border-t-0 md:border-l border-primary/10 pt-6 md:pt-0 md:pl-10">
            <div>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-text-primary">
                {profile.public_repos}
              </p>
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-secondary">
                Repos
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-text-primary">
                {profile.followers}
              </p>
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-secondary">
                Followers
              </p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-heading font-bold text-primary">
                {totalStars}
              </p>
              <p className="text-[10px] font-mono uppercase tracking-[0.2em] text-text-secondary">
                Stars
              </p>
            </div>
          </div>
        </motion.div>

        {/* Language Filters */}
        {languages.length > 1 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {languages.map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => setSelectedLang(lang)}
                className={`px-4 py-1.5 rounded-full text-xs font-mono uppercase tracking-widest transition-all ${
                  selectedLang === lang
                    ? "bg-primary text-white font-bold"
                    : "bg-surface-card text-text-secondary hover:text-primary"
                }`}
              >
                {lang}
              </button>
            ))}
          </div>
        )}

        {/* Repo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleRepos.map((repo, index) => (
            <motion.a
              key={repo.id}
              href={repo.html_url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeIn("up", "spring", Math.min(index * 0.06, 0.35), 0.5)}
              className="p-7 bg-surface-card border border-primary/5 rounded-md hover:bg-surface-floating hover:border-primary/25 hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <h4 className="text-lg font-heading font-bold text-text-primary group-hover:text-primary transition-colors truncate">
                    {repo.name}
                  </h4>
                  <span className="text-xs font-mono text-text-secondary group-hover:text-primary transition-colors">
                    ↗
                  </span>
                </div>
                <p className="text-sm text-text-secondary font-body leading-relaxed line-clamp-3 mb-5">
                  {repo.description || "Open-source engineering repository."}
                </p>
              </div>

              <div>
                {repo.topics?.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {repo.topics.slice(0, 3).map((topic) => (
                      <span
                        key={topic}
                        className="text-[10px] font-mono bg-primary/5 text-primary px-2.5 py-0.5 rounded-full"
                      >
                        #{topic}
                      </span>
                    ))}
                  </div>
                )}

                <div className="pt-4 border-t border-primary/10 flex items-center justify-between text-xs font-mono text-text-secondary">
                  <span className="flex items-center gap-2">
                    <span
                      className={`w-2.5 h-2.5 rounded-full ${
                        LANGUAGE_COLORS[repo.language] || "bg-primary"
                      }`}
                    />
                    {repo.language || "Code"}
                  </span>
                  <div className="flex items-center gap-4">
                    <span>★ {repo.stargazers_count}</span>
                    <span>⑂ {repo.forks_count}</span>
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(GitHubShowcase, "github");
