import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {styles} from '../styles';
import { staggerContainer } from '../utils/motions';

const SectionWrapper = (Component, idName) => function HOC() {
  const ref = useRef(null);
  // `animate` rather than `whileInView`: content that loads after the section
  // was scrolled to only picks up `animate`, and would otherwise stay invisible
  const inView = useInView(ref, { once: true, amount: 0.1 });

  return (
    <motion.section
      ref={ref}
      variants={staggerContainer()}
      initial='hidden'
      animate={inView ? 'show' : 'hidden'}
      className={`${styles.padding} max-w-7xl mx-auto relative z-10`}
    >
      {idName && (
        <span className="block h-0 w-0 scroll-mt-24" id={idName} aria-hidden="true" />
      )}
      <Component />
    </motion.section>
  )
}

export default SectionWrapper