import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { experiences as defaultExperiences } from "../constants";
import { SectionWrapper } from "../hoc";
import { textVariant, fadeIn } from "../utils/motions";
import { usePortfolioData } from "../context/PortfolioContext";

const ExperienceItem = ({ experience, index }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.1, 0.75)}
    className="py-12 border-b border-primary/5 last:border-0 group cursor-default"
  >
    <div className="grid grid-cols-12 gap-8 items-start">
      {/* Date/Period */}
      <div className="col-span-12 lg:col-span-3">
        <span className="text-primary font-mono text-xs uppercase tracking-[0.3em] font-bold">
          {experience.date}
        </span>
      </div>

      {/* Role & Company */}
      <div className="col-span-12 lg:col-span-4">
        <h3 className="text-3xl font-heading font-bold text-text-primary group-hover:text-primary transition-colors">
          {experience.title}
        </h3>
        <p className="text-primary font-mono text-[10px] uppercase tracking-widest mt-2 font-bold opacity-60">
          {experience.company_name}
        </p>
      </div>

      {/* Details */}
      <div className="col-span-12 lg:col-span-5">
        <ul className="list-none space-y-4">
          {experience.points.map((point, i) => (
            <li key={i} className="text-text-secondary text-base leading-relaxed font-body flex gap-4">
              <span className="text-primary opacity-30 mt-1.5">•</span>
              {point}
            </li>
          ))}
        </ul>
      </div>
    </div>
  </motion.div>
);

const Experience = () => {
  const portfolioData = usePortfolioData();
  const experiences =
    portfolioData?.experiences?.length > 0 ? portfolioData.experiences : defaultExperiences;

  return (
    <div className="asymmetric-grid">
      <div className="col-span-12 lg:col-span-10">
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Trajectory</p>
          <h2 className={styles.sectionHeadText}>Career Log.</h2>
        </motion.div>

        <div className="mt-24">
          {experiences.map((experience, index) => (
            <ExperienceItem key={index} experience={experience} index={index} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Experience, "experience");
