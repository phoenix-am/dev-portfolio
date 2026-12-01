import React from "react";
import { motion } from "framer-motion";
import { styles } from "../styles";
import { services as defaultServices } from "../constants";
import { fadeIn, textVariant } from "../utils/motions";
import { SectionWrapper } from '../hoc';
import { usePortfolioData } from "../context/PortfolioContext";

const ServiceList = ({ index, title, subtitle, icon }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.1, 0.75)}
    className="group py-8 first:pt-0 border-b border-primary/5 last:border-0 hover:bg-surface-section transition-colors duration-300 -mx-6 px-6 sm:-mx-16 sm:px-16 cursor-default"
  >
    <div className="flex items-center justify-between max-w-7xl mx-auto">
      <div className="flex flex-col">
        <span className="text-primary font-mono text-xs uppercase tracking-widest mb-1 opacity-50">
          0{index + 1} // {subtitle || "SPECIALIZATION"}
        </span>
        <h3 className="text-display-lg sm:text-5xl font-heading font-bold text-text-primary group-hover:text-primary transition-colors">
          {title}
        </h3>
      </div>
      {icon && (
        <div className="hidden sm:block">
          <img 
            src={icon} 
            alt={title} 
            className="w-16 h-16 object-contain grayscale opacity-20 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500 scale-75 group-hover:scale-100" 
          />
        </div>
      )}
    </div>
  </motion.div>
);

const About = () => {
  const portfolioData = usePortfolioData();
  const intro =
    portfolioData?.about?.intro ||
    "I'm a senior software engineer specialized in building high-performance digital architectures. With a focus on scalability and technical precision, I bridge the gap between complex backend systems and immersive frontend experiences.";
  const ethos =
    portfolioData?.about?.ethos ||
    "Collaborative, intentional, and driven by engineering excellence. My approach is rooted in the fusion of rigid structure and fluid storytelling.";
  const services =
    portfolioData?.services?.length > 0 ? portfolioData.services : defaultServices;

  return (
    <div className="asymmetric-grid">
      <div className="col-span-12 lg:col-span-10">
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Introduction</p>
          <h2 className={styles.sectionHeadText}>Technical Ethos.</h2>
        </motion.div>

        <motion.div
          variants={fadeIn("", "", 0.1, 1)}
          className="mt-8 grid grid-cols-12 gap-8"
        >
          <div className="col-span-12 lg:col-span-7">
            <p className="text-xl sm:text-2xl text-text-secondary leading-relaxed font-body">
              {intro}
            </p>
          </div>
          <div className="col-span-12 lg:col-span-5 flex flex-col justify-end">
            <p className="text-sm font-mono text-primary/60 border-l border-primary/20 pl-6 mb-2">
              {ethos}
            </p>
          </div>
        </motion.div>

        <div className="mt-32">
          <p className="text-primary font-mono text-xs uppercase tracking-[0.3em] mb-12 block border-b border-primary/10 pb-4">
            Areas of Expertise
          </p>
          <div className="flex flex-col">
            {services.map((service, index) => (
              <ServiceList key={service.title + index} index={index} {...service} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(About, 'about');
