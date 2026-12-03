import { motion, useReducedMotion } from "framer-motion";

const RevealHeading = ({ className, children, distance = 24, delay = 0 }) => {
  const reducedMotion = useReducedMotion();

  return (
    <motion.h2
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, delay: reducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.h2>
  );
};

export default RevealHeading;
