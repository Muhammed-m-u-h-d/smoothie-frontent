import { motion } from "framer-motion";

/**
 * Wraps children in a scroll-triggered reveal animation.
 * direction: "up" | "down" | "left" | "right"
 */
const offsets = {
  up: { y: 48, x: 0 },
  down: { y: -48, x: 0 },
  left: { y: 0, x: 48 },
  right: { y: 0, x: -48 },
};

const Reveal = ({ children, direction = "up", delay = 0, className = "", once = true }) => {
  const { x, y } = offsets[direction] || offsets.up;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x, y }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

export default Reveal;
