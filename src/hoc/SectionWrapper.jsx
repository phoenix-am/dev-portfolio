import {motion} from 'framer-motion';
import {styles} from '../styles';
import { staggerContainer } from '../utils/motions';

const SectionWrapper = (Component, idName) => function HOC() {
  return (
    <motion.section
      variants={staggerContainer()}
      initial='hidden'
      whileInView='show'
      viewport={{
        once: true,
        amount: 0.1
      }}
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