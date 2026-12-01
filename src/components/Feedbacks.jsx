import { motion } from "framer-motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motions";
import { testimonials as defaultTestimonials } from "../constants";
import { usePortfolioData } from "../context/PortfolioContext";

const FeedbackItem = ({ index, testimonial, name, designation, company, image }) => (
  <motion.div
    variants={fadeIn("up", "spring", index * 0.1, 0.75)}
    className="col-span-12 lg:col-span-6 flex flex-col justify-between p-10 bg-surface-card rounded-sm min-h-[400px] hover:bg-surface-floating transition-colors group"
  >
    <div>
        <span className="text-primary text-5xl font-heading font-black opacity-20 group-hover:opacity-100 transition-opacity">“</span>
        <p className="text-2xl sm:text-3xl font-heading font-bold text-text-primary leading-tight mt-2 mb-10">
            {testimonial}
        </p>
    </div>

    <div className="flex items-center gap-6 border-t border-primary/5 pt-8">
        {image ? (
          <img
              src={image}
              alt={`feedback-by-${name}`}
              className="w-14 h-14 rounded-full object-cover grayscale group-hover:grayscale-0 transition-all"
          />
        ) : (
          <div className="w-14 h-14 rounded-full bg-primary/10 text-primary font-heading font-bold flex items-center justify-center">
            {name?.slice(0, 2).toUpperCase()}
          </div>
        )}
        <div className="flex flex-col">
            <p className="text-text-primary font-heading font-bold text-lg">{name}</p>
            <p className="text-primary font-mono text-[10px] uppercase tracking-[0.2em] font-bold opacity-60">
                {designation} &nbsp;//&nbsp; {company}
            </p>
        </div>
    </div>
  </motion.div>
);

const Feedbacks = () => {
  const portfolioData = usePortfolioData();
  const testimonials =
    portfolioData?.testimonials?.length > 0 ? portfolioData.testimonials : defaultTestimonials;

  return (
    <div className="asymmetric-grid">
      <div className="col-span-12 lg:col-span-10">
        <motion.div variants={textVariant()}>
          <p className={styles.sectionSubText}>Consensus</p>
          <h2 className={styles.sectionHeadText}>Social Proof.</h2>
        </motion.div>

        <div className="mt-24 grid grid-cols-12 gap-8">
          {testimonials.map((testimonial, index) => (
            <FeedbackItem key={index} index={index} {...testimonial} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default SectionWrapper(Feedbacks, "");
