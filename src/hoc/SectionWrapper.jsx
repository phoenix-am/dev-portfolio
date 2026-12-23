import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const SectionWrapper = (Component, idName) => function HOC(props) {
  const ref = useRef(null);
  // `animate` rather than `whileInView`: content that loads after the section
  // was scrolled to only picks up `animate`, and would otherwise stay invisible
  const inView = useInView(ref, { once: true, amount: 0.05 });

  return (
    <motion.section
      ref={ref}
      id={idName || undefined}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="wrap py-16 lg:py-24"
    >
      <Component {...props} />
    </motion.section>
  );
};

export default SectionWrapper;
