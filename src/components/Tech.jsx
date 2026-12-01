import { motion } from "framer-motion";
import { SectionWrapper } from "../hoc";
import { technologies as defaultTechnologies } from "../constants";
import { fadeIn } from "../utils/motions";
import { usePortfolioData } from "../context/PortfolioContext";

const Tech = () => {
  const portfolioData = usePortfolioData();
  const technologies =
    portfolioData?.technologies?.length > 0 ? portfolioData.technologies : defaultTechnologies;

  return (
    <div className="asymmetric-grid">
      <div className="col-span-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-primary/10 pb-5 mb-14">
          <p className="text-primary font-mono text-xs uppercase tracking-[0.3em]">
            Core Infrastructure // Tech Stack
          </p>
          <span className="text-xs font-mono text-text-secondary">
            {technologies.length} Technologies
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {technologies.map((tech, index) => (
            <motion.div
              variants={fadeIn("up", "spring", Math.min(index * 0.04, 0.4), 0.5)}
              key={tech.name + index}
              className="p-5 bg-surface-card border border-primary/5 rounded-md hover:bg-surface-floating hover:border-primary/25 hover:-translate-y-0.5 transition-all duration-200 flex items-center gap-4 group"
            >
              {tech.icon ? (
                <div className="w-11 h-11 rounded-sm bg-surface-base/70 flex items-center justify-center flex-shrink-0">
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="w-6 h-6 object-contain grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
              ) : (
                <div className="w-11 h-11 rounded-sm bg-primary/10 text-primary font-heading font-bold text-sm flex items-center justify-center flex-shrink-0">
                  {tech.name?.slice(0, 2).toUpperCase()}
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-heading font-bold text-text-primary group-hover:text-primary transition-colors truncate">
                  {tech.name}
                </p>
                <p className="text-[10px] font-mono uppercase tracking-widest text-text-secondary/75 truncate">
                  {tech.category || "Core"}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Tech, "");
